"use client";

import { useEffect, useState } from "react";
import { createPost, fetchPosts } from "@/lib/posts";
import type { Post } from "@/lib/types";
import ComposeForm from "./ComposeForm";
import PostList from "./PostList";

// 쓰기 칸 + 목록. 목록 상태를 여기서 들고 있는다.
export default function Board() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true); // 처음 한 번만 "불러오는 중"
  // 이 숫자를 올리면 목록을 다시 불러온다.
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false; // 화면을 떠났거나 더 새 요청이 있으면 옛 결과는 버린다
    fetchPosts()
      .then((rows) => {
        if (!ignore) setPosts(rows);
      })
      .catch((err) => {
        console.error("목록 불러오기 실패", err);
        if (!ignore) setPosts([]);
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
      setReloadKey((k) => k + 1); // 새 글이 맨 위에 보이도록 다시 불러오기
      return true;
    } catch (err) {
      console.error("저장 실패", err);
      return false;
    }
  }

  return (
    <>
      <ComposeForm onSubmit={handleSubmit} />
      <PostList posts={posts} loading={loading} />
    </>
  );
}
