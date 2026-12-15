import type { Post } from "./types";

// 묶음 1 전용 가짜 글. 묶음 2 에서 Supabase 로 바꾸면서 지운다.
export const FAKE_POSTS: Post[] = [
  {
    id: 1,
    name: "옆집 이모",
    message: "귤 한 상자 문 앞에 두고 가요~ 맛있게 드세요 🍊",
    created_at: "2026-12-15T00:42:00Z",
  },
  {
    id: 2,
    name: "민준",
    message: "수학 시험 90점 받았어요!! 아이스크림 사 주세요 🍨",
    created_at: "2026-12-15T04:05:00Z",
  },
  {
    id: 3,
    name: "엄마",
    message: "저녁에 떡볶이 해 줄게! 일찍들 들어와 🥰",
    created_at: "2026-12-15T06:20:00Z",
  },
];
