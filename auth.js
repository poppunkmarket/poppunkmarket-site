
// ==========================================
// POP PUNK MARKET - SUPABASE AUTHENTICATION
// ==========================================

// 1. KONFIGURASI SUPABASE
const SUPABASE_URL = "https://ncxlybzztbcbqiygszzu.supabase.co";

const SUPABASE_KEY = "sb_publishable_LtinnhUMYKWkhZ0vs2zPHA_uGOl1-1W";

// 2. HUBUNGKAN SUPABASE
const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// 3. CEK STATUS LOGIN
async function cekLogin() {
    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
        console.error("Gagal memeriksa login:", error.message);
        return null;
    }

    return data.session;
}

// 4. DAFTAR AKUN
async function daftarAkun(email, password, username) {
    const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
            data: { username }
        }
    });

    if (error) {
        return { sukses: false, pesan: error.message };
    }

    return { sukses: true, data };
}

// 5. LOGIN AKUN
async function loginAkun(email, password) {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        return { sukses: false, pesan: error.message };
    }

    return { sukses: true, data };
}

// 6. LOGOUT AKUN
async function logoutAkun() {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        return { sukses: false, pesan: error.message };
    }

    return { sukses: true };
}

// 7. VERIFIKASI OTP
async function verifikasiOTP(email, kode) {
    const { data, error } = await supabaseClient.auth.verifyOtp({
        email,
        token: kode,
        type: "signup"
    });

    if (error) {
        return { sukses: false, pesan: error.message };
    }

    return { sukses: true, data };
}

// 8. CEK ROLE AKUN
async function cekRoleAkun() {
    const { data: userData, error: userError } =
        await supabaseClient.auth.getUser();

    if (userError || !userData.user) {
        return {
            sukses: false,
            pesan: "Belum login"
        };
    }

    const { data, error } = await supabaseClient
        .from("user_roles")
        .select("role")
        .eq("user_id", userData.user.id)
        .maybeSingle();

    if (error) {
        return {
            sukses: false,
            pesan: error.message
        };
    }

    return {
        sukses: true,
        role: data ? data.role : "customer"
    };
}

// 9. BUAT FUNGSI BISA DIAKSES GLOBAL
window.cekLogin = cekLogin;
window.daftarAkun = daftarAkun;
window.loginAkun = loginAkun;
window.logoutAkun = logoutAkun;
window.verifikasiOTP = verifikasiOTP;
window.cekRoleAkun = cekRoleAkun;

// ==========================================
// SELESAI
// ==========================================
