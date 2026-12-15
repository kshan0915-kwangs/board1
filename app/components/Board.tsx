"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPost, fetchPosts, findSavedPost, LIST_LIMIT, SaveError } from "@/lib/posts";
import { sortPosts, type SortKey } from "@/lib/sort";
import type { Post } from "@/lib/types";
import ComposeForm from "./ComposeForm";
import PostList from "./PostList";
import Toast from "./Toast";

const FAIL_MESSAGE = "앗, 잠시 후 다시 시도해 주세요 🙏";
const UNSURE_MESSAGE = "앗, 연결이 불안해요. 다시 눌러 주시면 겹치지 않게 남길게요 🙏";
// 저장 확인 때 "실패한 시각" 보다 이만큼 앞에서부터 찾는다 (내 컴퓨터와 서버 시계가 달라도 찾도록).
const CLOCK_SLACK_MS = 10 * 60 * 1000;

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

  return (
    <>
      <ComposeForm onSubmit={handleSubmit} />
      <PostList
        posts={shownPosts}
        loading={loading}
        failed={loadFailed}
        sortKey={sortKey}
        onSortChange={setSortKey}
      />
      <Toast message={notice} />
    </>
  );
}
