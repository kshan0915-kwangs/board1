"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { addComment, deleteComment, fetchComments, updateComment } from "@/lib/comments";
import { createPost, fetchPosts, findSavedPost, LIST_LIMIT, SaveError } from "@/lib/posts";
import { sortPosts, type SortKey } from "@/lib/sort";
import type { Comment, Post } from "@/lib/types";
import ComposeForm from "./ComposeForm";
import Latest from "./Latest";
import PostList from "./PostList";
import Toast from "./Toast";
import styles from "./Board.module.css";

const FAIL_MESSAGE = "앗, 잠시 후 다시 시도해 주세요 🙏";
const UNSURE_MESSAGE = "앗, 연결이 불안해요. 다시 눌러 주시면 겹치지 않게 남길게요 🙏";
// 저장 확인 때 "실패한 시각" 보다 이만큼 앞에서부터 찾는다 (내 컴퓨터와 서버 시계가 달라도 찾도록).
const CLOCK_SLACK_MS = 10 * 60 * 1000;
const COMMENT_ADD_FAIL = "앗, 댓글을 달지 못했어요. 잠시 후 다시 시도해 주세요 🙏";
const COMMENT_EDIT_FAIL = "앗, 댓글을 고치지 못했어요. 잠시 후 다시 시도해 주세요 🙏";
const COMMENT_DELETE_FAIL = "앗, 댓글을 지우지 못했어요. 잠시 후 다시 시도해 주세요 🙏";

// 결과를 모르는 채로 실패한 글 (같은 글을 다시 보내면 먼저 저장됐는지 확인한다)
type Unsure = { name: string; message: string; since: string };

// 쓰기 칸 + 목록 + 실패 알림. 목록 상태를 여기서 들고 있는다.
export default function Board() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true); // 처음 한 번만 "불러오는 중"
  const [notice, setNotice] = useState<string | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("latest"); // 새로고침하면 최신순
  const shownPosts = useMemo(() => sortPosts(posts, sortKey), [posts, sortKey]);
  // 맨 위에 크게 보일 가장 새 글 (정렬 버튼과 상관없이)
  const latest = useMemo(() => sortPosts(posts, "latest")[0] ?? null, [posts]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentsFailed, setCommentsFailed] = useState(false);
  // 한마디 id → 그 한마디의 댓글들 (오래된 것부터)
  const commentsByPost = useMemo(() => {
    const map = new Map<string, Comment[]>();
    for (const c of comments) map.set(c.post_id, [...(map.get(c.post_id) ?? []), c]);
    return map;
  }, [comments]);
  // 이 숫자를 올리면 목록을 다시 불러온다.
  const [reloadKey, setReloadKey] = useState(0);
  // 저장 직후의 다시 불러오기는 실패해도 알림을 띄우지 않는다 (글은 이미 저장됐으므로).
  const quietReloadRef = useRef(false);
  const unsureRef = useRef<Unsure | null>(null);

  useEffect(() => {
    let ignore = false; // 화면을 떠났거나 더 새 요청이 있으면 옛 결과는 버린다
    const quiet = quietReloadRef.current;
    quietReloadRef.current = false;
    fetchPosts()
      .then((rows) => {
        if (ignore) return;
        setPosts(rows);
        setLoadFailed(false);
        setNotice(null);
        // 댓글은 한마디를 받은 뒤에 따로 불러온다. 실패해도 한마디 목록은 그대로 보인다.
        fetchComments(rows.map((r) => r.id))
          .then((list) => {
            if (ignore) return;
            setComments(list);
            setCommentsFailed(false);
          })
          .catch((err) => {
            console.error("댓글 불러오기 실패", err);
            if (!ignore) setCommentsFailed(true);
          });
      })
      .catch((err) => {
        console.error("목록 불러오기 실패", err);
        if (ignore || quiet) return;
        setLoadFailed(true);
        setNotice(FAIL_MESSAGE); // 목록은 지금 보이던 그대로 둔다
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  // 저장된 글을 맨 위에 바로 넣고, 다른 사람의 새 글도 보이도록 조용히 다시 불러온다.
  function showSaved(post: Post) {
    unsureRef.current = null;
    setNotice(null);
    setPosts((prev) => [post, ...prev.filter((p) => p.id !== post.id)].slice(0, LIST_LIMIT));
    quietReloadRef.current = true;
    setReloadKey((k) => k + 1);
  }

  async function handleSubmit(rawName: string, rawMessage: string): Promise<boolean> {
    const name = rawName.trim();
    const message = rawMessage.trim();
    const unsure = unsureRef.current;
    const sameAsUnsure = unsure !== null && unsure.name === name && unsure.message === message;

    // 1) 지난번에 결과를 모른 채 실패한 같은 글이면, 이미 저장됐는지 먼저 확인
    if (sameAsUnsure) {
      try {
        const saved = await findSavedPost(name, message, unsure.since);
        if (saved) {
          showSaved(saved);
          return true;
        }
      } catch (err) {
        console.error("저장 확인 실패", err);
        setNotice(UNSURE_MESSAGE); // 아직도 연결이 안 됨 → 겹칠까 봐 저장하지 않음
        return false;
      }
    }

    // 2) 저장
    const since = new Date(Date.now() - CLOCK_SLACK_MS).toISOString();
    try {
      showSaved(await createPost(name, message));
      return true;
    } catch (err) {
      console.error("저장 실패", err);
      if (err instanceof SaveError && err.uncertain) {
        // 처음 실패한 시각을 그대로 둔다 (여러 번 실패해도 맨 처음 것부터 찾도록)
        unsureRef.current = sameAsUnsure ? unsure : { name, message, since };
        setNotice(UNSURE_MESSAGE);
      } else {
        setNotice(FAIL_MESSAGE); // 서버가 분명히 거절 → 저장 안 됨
      }
      return false;
    }
  }

  // 댓글 달기·고치기·지우기: 성공하면 화면 목록만 바로 고친다 (다시 불러오지 않음)
  async function handleAddComment(postId: string, name: string, message: string): Promise<boolean> {
    try {
      const saved = await addComment(postId, name, message);
      setComments((prev) => [...prev.filter((c) => c.id !== saved.id), saved]);
      setNotice(null);
      return true;
    } catch (err) {
      console.error("댓글 달기 실패", err);
      setNotice(COMMENT_ADD_FAIL);
      return false;
    }
  }

  async function handleEditComment(id: string, message: string): Promise<boolean> {
    try {
      const saved = await updateComment(id, message);
      setComments((prev) => prev.map((c) => (c.id === saved.id ? saved : c)));
      setNotice(null);
      return true;
    } catch (err) {
      console.error("댓글 고치기 실패", err);
      setNotice(COMMENT_EDIT_FAIL);
      return false;
    }
  }

  async function handleDeleteComment(id: string): Promise<boolean> {
    try {
      await deleteComment(id);
      setComments((prev) => prev.filter((c) => c.id !== id));
      setNotice(null);
      return true;
    } catch (err) {
      console.error("댓글 지우기 실패", err);
      setNotice(COMMENT_DELETE_FAIL);
      return false;
    }
  }

  return (
    <div className={styles.layout}>
      {latest && (
        <div className={styles.top}>
          <Latest post={latest} />
        </div>
      )}
      <div className={styles.aside}>
        <ComposeForm onSubmit={handleSubmit} />
      </div>
      <div className={styles.list}>
        <PostList
          posts={shownPosts}
          loading={loading}
          failed={loadFailed}
          sortKey={sortKey}
          onSortChange={setSortKey}
          commentsByPost={commentsByPost}
          commentsFailed={commentsFailed}
          onAdd={handleAddComment}
          onEdit={handleEditComment}
          onDelete={handleDeleteComment}
        />
      </div>
      <Toast message={notice} />
    </div>
  );
}
