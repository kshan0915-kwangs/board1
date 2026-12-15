"use client";

import { useEffect, useMemo, useState } from "react";
import { createPost, fetchPosts } from "@/lib/posts";
import { sortPosts, type SortKey } from "@/lib/sort";
import type { Post } from "@/lib/types";
import ComposeForm from "./ComposeForm";
import PostList from "./PostList";
import Toast from "./Toast";

const FAIL_MESSAGE = "앗, 잠시 후 다시 시도해 주세요 🙏";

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

  useEffect(() => {
    let ignore = false; // 화면을 떠났거나 더 새 요청이 있으면 옛 결과는 버린다
    fetchPosts()
      .then((rows) => {
        if (ignore) return;
        setPosts(rows);
        setLoadFailed(false);
        setNotice(null);
      })
      .catch((err) => {
        console.error("목록 불러오기 실패", err);
        if (ignore) return;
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

  async function handleSubmit(name: string, message: string): Promise<boolean> {
    try {
      await createPost(name, message);
      setNotice(null);
      setReloadKey((k) => k + 1); // 새 글이 맨 위에 보이도록 다시 불러오기
      return true;
    } catch (err) {
      console.error("저장 실패", err);
      setNotice(FAIL_MESSAGE); // 입력 내용은 ComposeForm 이 그대로 둔다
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
