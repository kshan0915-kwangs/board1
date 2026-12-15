import type { Post } from "./types";

export type SortKey = "latest" | "name";

export const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "latest", label: "최신순" },
  { key: "name", label: "이름순" },
];

// 한국어 가나다순. 영어 대소문자는 같게 보고, 숫자는 크기대로 (이모2 < 이모10).
const nameCollator = new Intl.Collator("ko", { sensitivity: "base", numeric: true });

const newestFirst = (a: Post, b: Post) => Date.parse(b.created_at) - Date.parse(a.created_at);

// SPEC.md 5-1: 불러온 글 안에서만 순서를 바꾼다. 원래 배열은 건드리지 않는다.
export function sortPosts(posts: Post[], key: SortKey): Post[] {
  const copy = [...posts];
  if (key === "name") {
    return copy.sort((a, b) => nameCollator.compare(a.name.trim(), b.name.trim()) || newestFirst(a, b));
  }
  return copy.sort(newestFirst);
}
