import { supabase } from "./supabase";
import type { Post } from "./types";

// SPEC.md 3번 계약표를 그대로 옮긴 함수들.

const LIST_LIMIT = 50;

// 목록 보기 (GET): 최신순, 최대 50개
export async function fetchPosts(): Promise<Post[]> {
  if (!supabase) throw new Error("Supabase 환경 변수가 없습니다");
  const { data, error } = await supabase
    .from("posts")
    .select("id, name, message, created_at")
    .order("created_at", { ascending: false })
    .limit(LIST_LIMIT);
  if (error) throw error;
  return data ?? [];
}
