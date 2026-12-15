import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// 열쇠 값은 .env.local(로컬) 또는 Vercel 환경 변수에만 둔다. 여기에는 이름만 쓴다.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// 값이 없으면 null. 화면은 이것을 "불러오기 실패" 로 다룬다.
export const supabase: SupabaseClient | null =
  url && publishableKey
    ? createClient(url, publishableKey, { auth: { persistSession: false } })
    : null;
