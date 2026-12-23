import { getSupabaseClient } from "./getSupabaseClient.js";


export async function login(email, password) {
    const client = getSupabaseClient();
    const { data, error } = await client.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        throw error;
    }

    const { data: profile, error: profileError } = await client
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .single();

    if (profileError || profile?.role !== "admin") {
        const { error: signOutError } = await client.auth.signOut();
        if (signOutError) {
            throw signOutError;
        }
        throw new Error("Akses ditolak. Akun bukan Admin.");
    }

    window.location.href = "/admin/dashboard.html";
}

export async function logout() {
    const client = getSupabaseClient();
    const { error } = await client.auth.signOut();

    if (error) {
        throw error;
    }

    window.location.href = "/admin/login.html";
}

export async function getCurrentUser() {
    const client = getSupabaseClient();
    const { data, error } = await client.auth.getUser();

    if (error) {
        return null;
    }

    return data.user;
}

export async function isAdmin() {
    const user = await getCurrentUser();

    if (!user) {
        return false;
    }

    const client = getSupabaseClient();
    const { data, error } = await client
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

    return !error && data?.role === "admin";
}

export async function protectAdminPage() {
    try {
        if (await isAdmin()) {
            return true;
        }
    } catch (error) {
        console.error("Could not verify admin access.", error);
    }

    window.location.replace("/admin/login.html");
    return false;
}