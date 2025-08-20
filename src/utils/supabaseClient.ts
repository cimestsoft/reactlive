import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("❌ Supabase 환경변수가 설정되지 않았습니다!");
  console.error("프로젝트 루트에 .env 파일을 생성하고 다음 내용을 추가하세요:");
  console.error("VITE_SUPABASE_URL=your_supabase_project_url");
  console.error("VITE_SUPABASE_ANON_KEY=your_supabase_anon_key");
  throw new Error("Supabase URL and Anon Key must be defined in .env file");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
