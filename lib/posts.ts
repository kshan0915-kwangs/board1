import { supabase } from "./supabase";
import type { Post } from "./types";

// SPEC.md 3번 계약표를 그대로 옮긴 함수들.

export const LIST_LIMIT = 50;
const COLUMNS = "id, name, message, created_at";

// 요청마다 이 시간 안에 대답이 없으면 멈추고 실패로 본다 (버튼이 계속 잠기지 않게).
export const REQUEST_TIMEOUT_MS = 10_000;
// AbortSignal.timeout 이 없는 오래된 브라우저(예: iOS 15 Safari)에서는 AbortController 로 대신한다.
export function timeout(): AbortSignal {
  if (typeof AbortSignal.timeout === "function") return AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  const controller = new AbortController();
  setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  return controller.signal;
}

export function client() {
  if (!supabase) throw new Error("Supabase 환경 변수가 없습니다");
  return supabase;
}

// 저장 실패. uncertain 이면 서버에 저장됐는지 알 수 없다 (연결 끊김·시간 초과로 대답을 못 받음).
export class SaveError extends Error {
  constructor(
    readonly uncertain: boolean,
    readonly cause?: unknown,
  ) {
    super(uncertain ? "저장 결과를 모름" : "저장 거절됨");
  }
}

// 목록 보기 (GET): 최신순, 최대 50개
export async function fetchPosts(): Promise<Post[]> {
  const { data, error } = await client()
    .from("posts")
    .select(COLUMNS)
    .order("created_at", { ascending: false })
    .limit(LIST_LIMIT)
    .abortSignal(timeout());
  if (error) throw error;
  return data ?? [];
}

// 한마디 남기기 (POST): 저장된 글 한 줄을 돌려받는다. name·message 는 이미 앞뒤 공백을 뺀 값.
export async function createPost(name: string, message: string): Promise<Post> {
  const { data, error, status } = await client()
    .from("posts")
    .insert({ name, message })
    .select(COLUMNS)
    .abortSignal(timeout())
    .single();
  if (!error && data) return data;
  // status 0 = 서버 대답을 못 받음 → 저장됐을 수도 있음. 그 밖에는 서버가 분명히 거절.
  throw new SaveError(status === 0, error);
}

// 저장 확인 (GET): since 이후에 같은 이름·한마디로 저장된 글이 있으면 돌려준다.
export async function findSavedPost(name: string, message: string, since: string): Promise<Post | null> {
  const { data, error } = await client()
    .from("posts")
    .select(COLUMNS)
    .eq("name", name)
    .eq("message", message)
    .gte("created_at", since)
    .order("created_at", { ascending: false })
    .limit(1)
    .abortSignal(timeout());
  if (error) throw error;
  return data?.[0] ?? null;
}
