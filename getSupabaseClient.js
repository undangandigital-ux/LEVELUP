import { supabase } from "./supabase.js";

export function getSupabaseClient() {
    if (!supabase) {
        throw new Error("Supabase belum dikonfigurasi.");
    }

    return supabase;
}
