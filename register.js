
/* ==========================================
   POP PUNK MARKET ♡
   REGISTER SYSTEM
========================================== */

// Ambil elemen HTML
const registerForm = document.getElementById("registerForm");
const registerButton = document.getElementById("registerButton");
const message = document.getElementById("message");

// ==========================================
// PROSES PENDAFTARAN
// ==========================================

registerForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    // Ambil data formulir
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    // ======================================
    // VALIDASI
    // ======================================

    if (username.length < 3) {
        message.textContent = "Nama pengguna minimal 3 karakter!";
        return;
    }

    if (password.length < 6) {
        message.textContent = "Password minimal 6 karakter!";
        return;
    }

    if (!email) {
        message.textContent = "Masukkan email terlebih dahulu!";
        return;
    }

    // ======================================
    // MULAI PENDAFTARAN
    // ======================================

    registerButton.disabled = true;
    registerButton.textContent = "MEMPROSES...";

    message.textContent = "Sedang membuat akun...";

    try {

        // Kirim data ke Supabase
        const hasil = await daftarAkun(email, password, username);

        // ==================================
        // JIKA PENDAFTARAN GAGAL
        // ==================================

        if (!hasil.sukses) {

            message.textContent = "Gagal: " + hasil.pesan;

            registerButton.disabled = false;
            registerButton.textContent = "DAFTAR SEKARANG";

            return;
        }

        // ==================================
        // SIMPAN EMAIL SEMENTARA
        // ==================================

        sessionStorage.setItem("ppm_verify_email", email);

        // ==================================
        // ARAHKAN KE HALAMAN VERIFIKASI
        // ==================================

        message.textContent =
            "Pendaftaran berhasil! Mengarahkan ke verifikasi...";

        registerButton.textContent = "BERHASIL!";

        setTimeout(function() {
            window.location.href = "../verify/verify.html";
        }, 1000);

    } catch (error) {

        message.textContent =
            "Terjadi kesalahan: " + error.message;

        registerButton.disabled = false;
        registerButton.textContent = "DAFTAR SEKARANG";

    }

});

// ==========================================
// SELESAI
// ==========================================
