import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Analysis = {
  id: string;
  created_at: string;
  disease_id: string;
  disease_label: string;
  probability: number;
  is_healthy: boolean;
  raw_results: Array<{ label: string; score: number }>;
  image_name: string | null;
};
