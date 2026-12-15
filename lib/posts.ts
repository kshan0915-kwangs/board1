import { supabase } from "./supabase";
import type { Post } from "./types";

// SPEC.md 3번 계약표를 그대로 옮긴 함수들.

const LIST_LIMIT = 50;

// 요청마다 이 시간 안에 대답이 없으면 멈추고 실패로 본다 (버튼이 계속 잠기지 않게).
export const REQUEST_TIMEOUT_MS = 10_000;
const timeout = () => AbortSignal.timeout(REQUEST_TIMEOUT_MS);

// 목록 보기 (GET): 최신순, 최대 50개
export async function fetchPosts(): Promise<Post[]> {
  if (!supabase) throw new Error("Supabase 환경 변수가 없습니다");
  const { data, error } = await supabase
    .from("posts")
    .select("id, name, message, created_at")
    .order("created_at", { ascending: false })
    .limit(LIST_LIMIT)
    .abortSignal(timeout());
  if (error) throw error;
  return data ?? [];
}

// 한마디 남기기 (POST): 앞뒤 공백을 뺀 이름과 한마디를 보낸다
export async function createPost(name: string, message: string): Promise<void> {
  if (!supabase) throw new Error("Supabase 환경 변수가 없습니다");
  const { error } = await supabase
    .from("posts")
    .insert({ name: name.trim(), message: message.trim() })
    .abortSignal(timeout());
  if (error) throw error;
}
