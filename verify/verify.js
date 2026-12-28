

/* ==========================================
   POP PUNK MARKET ♡
   OTP VERIFICATION JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. AMBIL ELEMEN HTML
    // ======================================

    const verifyForm = document.getElementById("verifyForm");
    const verifyEmail = document.getElementById("verifyEmail");
    const verifyCode = document.getElementById("verifyCode");
    const verifyButton = document.getElementById("verifyButton");
    const verifyMessage = document.getElementById("verifyMessage");


    // ======================================
    // 2. TAMPILKAN EMAIL PENDAFTARAN
    // ======================================

    const emailTersimpan = sessionStorage.getItem("ppm_verify_email");

    if (emailTersimpan) {
        verifyEmail.value = emailTersimpan;
    }


    // ======================================
    // 3. BATASI INPUT OTP 8 DIGIT
    // ======================================

    verifyCode.addEventListener("input", function () {

        this.value = this.value
            .replace(/\D/g, "")
            .slice(0, 8);

    });


    // ======================================
    // 4. PROSES VERIFIKASI OTP
    // ======================================

    verifyForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const email = verifyEmail.value.trim();
        const kode = verifyCode.value.trim();

        // Periksa email
        if (!email) {
            verifyMessage.textContent = "Masukkan email pendaftaran!";
            return;
        }

        // Periksa jumlah digit
        if (!/^\d{8}$/.test(kode)) {
            verifyMessage.textContent =
                "Kode OTP harus terdiri dari 8 digit!";
            return;
        }

        verifyButton.disabled = true;
        verifyButton.textContent = "MEMERIKSA KODE...";

        verifyMessage.textContent = "Sedang memverifikasi akun...";

        try {

            // Hubungkan ke fungsi verifikasi Supabase
            const hasil = await verifikasiOTP(email, kode);

            // Jika kode salah atau gagal
            if (!hasil.sukses) {

                verifyMessage.textContent =
                    "Verifikasi gagal: " + hasil.pesan;

                verifyButton.disabled = false;
                verifyButton.innerHTML =
                    '<i class="fa-solid fa-shield-check"></i> VERIFIKASI SEKARANG';

                return;
            }

            // Jika berhasil
            verifyMessage.style.color = "#65e6a5";

            verifyMessage.textContent =
                "Verifikasi berhasil! Mengalihkan...";

            // Hapus email sementara
            sessionStorage.removeItem("ppm_verify_email");

            // Masuk ke halaman utama
            setTimeout(function () {
                window.location.href = "../index.html";
            }, 1200);

        } catch (error) {

            verifyMessage.textContent =
                "Terjadi kesalahan: " + error.message;

            verifyButton.disabled = false;
            verifyButton.innerHTML =
                '<i class="fa-solid fa-shield-check"></i> VERIFIKASI SEKARANG';

        }

    });

});
