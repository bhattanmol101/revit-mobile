import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://polsjqhrbgmnoivxcjrj.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBvbHNqcWhyYmdtbm9pdnhjanJqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mzc1MzI0NzQsImV4cCI6MjA1MzEwODQ3NH0.7PbvPQj04c-zV4vK0hbHmvXYUq9m_6zvdh9QqO8edVk";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
