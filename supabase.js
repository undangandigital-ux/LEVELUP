// Public browser configuration. Keep authorization enforced with Supabase RLS.
export const SUPABASE_URL = "https://osqgngsojchemulsstjc.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_Hpj_UjRZHTWJA6tyjZ2k8w_8PyRNPcL";

if (!window.supabase || typeof window.supabase.createClient !== "function") {
    throw new Error("Supabase JS SDK belum dimuat.");
}

export const supabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
