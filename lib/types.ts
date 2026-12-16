// SPEC.md 2번: posts 표의 한 줄
export type Post = {
  id: string; // uuid (지금 Supabase 표 기준)
  name: string;
  message: string;
  created_at: string; // ISO 시각 (DB 의 timestamptz)
};

// SPEC.md 5-3: comments 표의 한 줄 (브라우저가 읽을 수 있는 칸만)
export type Comment = {
  id: string;
  post_id: string;
  name: string;
  message: string;
  created_at: string;
  updated_at: string | null; // 고친 적이 있으면 그 시각
};
