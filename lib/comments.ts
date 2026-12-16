import { browserKeyStore, newToken } from "./commentKeys";
import { client, timeout } from "./posts";
import type { Comment } from "./types";

// SPEC.md 5-3 계약표를 그대로 옮긴 함수들. 쓰기·고치기·지우기는 Supabase 함수(rpc)로만 한다.

const COLUMNS = "id, post_id, name, message, created_at, updated_at";
// 한 번에 읽는 댓글 최대 개수 (한마디 50개 × 넉넉히)
const COMMENT_LIMIT = 1000;

// 댓글 보기 (GET): 보이는 한마디들의 댓글을 한 번에, 오래된 것부터
export async function fetchComments(postIds: string[]): Promise<Comment[]> {
  if (postIds.length === 0) return [];
  const { data, error } = await client()
    .from("comments")
    .select(COLUMNS)
    .in("post_id", postIds)
    .order("created_at", { ascending: true })
    .limit(COMMENT_LIMIT)
    .abortSignal(timeout());
  if (error) throw error;
  return data ?? [];
}

// 댓글 달기: 새 비밀 표를 만들어 함께 보내고, 저장되면 이 브라우저에 기억한다
export async function addComment(postId: string, name: string, message: string): Promise<Comment> {
  const token = newToken();
  const { data, error } = await client()
    .rpc("add_comment", { p_post_id: postId, p_name: name, p_message: message, p_token: token })
    .abortSignal(timeout());
  const row = (data as Comment[] | null)?.[0];
  if (error || !row) throw error ?? new Error("댓글이 저장되지 않았어요");
  browserKeyStore().save(row.id, token);
  return row;
}

// 댓글 고치기: 내 비밀 표가 맞을 때만 고쳐진다. 고쳐진 댓글을 돌려준다
export async function updateComment(id: string, message: string): Promise<Comment> {
  const token = browserKeyStore().get(id);
  if (!token) throw new Error("이 브라우저에서 쓴 댓글이 아니에요");
  const { data, error } = await client()
    .rpc("update_comment", { p_id: id, p_token: token, p_message: message })
    .abortSignal(timeout());
  const row = (data as Comment[] | null)?.[0];
  if (error || !row) throw error ?? new Error("댓글을 고치지 못했어요");
  return row;
}

// 댓글 지우기: 내 비밀 표가 맞을 때만 지워진다
export async function deleteComment(id: string): Promise<void> {
  const keys = browserKeyStore();
  const token = keys.get(id);
  if (!token) throw new Error("이 브라우저에서 쓴 댓글이 아니에요");
  const { data, error } = await client()
    .rpc("delete_comment", { p_id: id, p_token: token })
    .abortSignal(timeout());
  if (error) throw error;
  // false = 이미 지워졌거나 표가 안 맞음. 어느 쪽이든 화면에서는 빼고 기억도 지운다
  keys.remove(id);
  if (data !== true) console.warn("지울 댓글을 찾지 못함", id);
}

export function isMyComment(id: string): boolean {
  return browserKeyStore().isMine(id);
}
