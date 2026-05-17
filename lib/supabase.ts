import { createClient } from "@supabase/supabase-js";

const supabaseUrl: string = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey: string =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export function supabaseAdmin() {
  const serviceRoleKey: string =
    process.env.SUPABASE_SERVICE_ROLE_KEY || "";

  return createClient(supabaseUrl, serviceRoleKey);
}