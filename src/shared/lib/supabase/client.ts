import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { Database } from '@/type/supabase'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// 환경 변수가 없는 로컬에서는 null 이다. 모듈을 불러오는 순간 createClient 가 던지면
// 이 클라이언트를 쓰는 화면이 통째로 500 이 되므로, 쓰는 쪽에서 null 을 확인한다. (조회수 표시는 2026-12-06 에 없앴다)
export const supabase: SupabaseClient<Database> | null =
  supabaseUrl && supabaseAnonKey ? createClient<Database>(supabaseUrl, supabaseAnonKey) : null
