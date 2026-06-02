import { createClient } from '@supabase/supabase-js'

// 環境変数からSupabaseの接続情報を取得（.envファイルで管理）
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
