// SPEC.md 2번: posts 표의 한 줄
export type Post = {
  id: number;
  name: string;
  message: string;
  created_at: string; // ISO 시각 (DB 의 timestamptz)
};
