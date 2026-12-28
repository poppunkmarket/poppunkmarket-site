
/* ==========================================
   POP PUNK MARKET ♡
   PROFILE JAVASCRIPT
   ELaina THEME
========================================== */


// ==========================================
// 1. MODAL LOGOUT
// ==========================================

window.bukaModalLogout = function () {
    document.getElementById("logoutModal")
        ?.classList.add("active");
};

window.tutupModalLogout = function () {
    document.getElementById("logoutModal")
        ?.classList.remove("active");
};


// ==========================================
// 2. PROGRAM PROFIL
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // --------------------------------------
    // AMBIL ELEMEN HTML
    // --------------------------------------

    const profileUsername = document.getElementById("profileUsername");
    const profileEmail = document.getElementById("profileEmail");
    const accountStatus = document.getElementById("accountStatus");
    const userID = document.getElementById("userID");

    const usernameForm = document.getElementById("usernameForm");
    const emailForm = document.getElementById("emailForm");
    const passwordForm = document.getElementById("passwordForm");

    const copyID = document.getElementById("copyID");
    const confirmLogout = document.getElementById("confirmLogout");

    const otpVerification = document.getElementById("otpVerification");
    const emailOtp = document.getElementById("emailOtp");
    const verifyEmailButton = document.getElementById("verifyEmailButton");


    // ======================================
    // 3. FUNGSI PESAN
    // ======================================

    /**
     * Menampilkan pesan pada elemen HTML.
     * @param {string} id
     * @param {string} pesan
     * @param {boolean} [sukses=false]
     */

    function tampilkanPesan(id, pesan, sukses = false) {

        const elemen = document.getElementById(id);

        if (!elemen) return;

        elemen.textContent = pesan;

        elemen.style.color = sukses
            ? "#65e6a5"
            : "#ff75b8";
    }


    // ======================================
    // 4. DATA AKUN
    // ======================================

    let currentUser = null;
    let pendingEmail = "";


    // ======================================
    // 5. MUAT PROFIL
    // ======================================

    async function muatProfil() {

        try {

            const session = await cekLogin();

            if (!session || !session.user) {
                window.location.href = "../login.html";
                return;
            }

            currentUser = session.user;

            profileUsername.textContent =
                currentUser.user_metadata?.username || "Pengguna";

            profileEmail.textContent =
                currentUser.email || "-";

            userID.value =
                currentUser.id || "";

            const sudahVerifikasi =
                !!(
                    currentUser.email_confirmed_at ||
                    currentUser.confirmed_at
                );

            accountStatus.textContent = sudahVerifikasi
                ? "✓ Email Terverifikasi"
                : "⚠ Email Belum Terverifikasi";

        } catch (error) {

            console.error("Gagal memuat profil:", error);

            accountStatus.textContent =
                "Error: " + error.message;
        }
    }


    // ======================================
    // 6. UBAH USERNAME
    // ======================================

    usernameForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const username =
            document.getElementById("newUsername").value.trim();

        const button =
            document.getElementById("usernameButton");

        if (username.length < 3) {

            tampilkanPesan(
                "usernameMessage",
                "Username minimal 3 karakter!"
            );

            return;
        }

        button.disabled = true;
        button.textContent = "MENYIMPAN...";

        try {

            const { data, error } =
                await supabaseClient.auth.updateUser({
                    data: { username: username }
                });

            if (error) throw error;

            if (!data?.user) {
                throw new Error("Data akun tidak ditemukan.");
            }

            currentUser = data.user;

            profileUsername.textContent = username;

            tampilkanPesan(
                "usernameMessage",
                "Username berhasil diperbarui!",
                true
            );

            document.getElementById("newUsername").value = "";

        } catch (error) {

            tampilkanPesan(
                "usernameMessage",
                "Gagal: " + error.message
            );
        }

        button.disabled = false;
        button.textContent = "Simpan Username";
    });


    // ======================================
    // 7. KIRIM OTP EMAIL BARU
    // ======================================

    emailForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const email =
            document.getElementById("newEmail").value.trim();

        const button =
            document.getElementById("emailButton");

        if (!currentUser) {

            tampilkanPesan(
                "emailMessage",
                "Data akun belum tersedia."
            );

            return;
        }

        if (!email) return;

        if (
            email.toLowerCase() ===
            (currentUser.email || "").toLowerCase()
        ) {

            tampilkanPesan(
                "emailMessage",
                "Email baru tidak boleh sama dengan email lama!"
            );

            return;
        }

        button.disabled = true;
        button.textContent = "MENGIRIM OTP...";

        try {

            const { error } =
                await supabaseClient.auth.updateUser({
                    email: email
                });

            if (error) throw error;

            pendingEmail = email;

            otpVerification.style.display = "block";

            tampilkanPesan(
                "emailMessage",
                "Permintaan OTP berhasil. Periksa inbox email baru kamu.",
                true
            );

            tampilkanPesan("otpMessage", "");

        } catch (error) {

            tampilkanPesan(
                "emailMessage",
                "Gagal mengirim OTP: " + error.message
            );
        }

        button.disabled = false;
        button.textContent = "Kirim Ulang Kode OTP";
    });


    // ======================================
    // 8. VERIFIKASI OTP EMAIL
    // ======================================

    verifyEmailButton.addEventListener("click", async function () {

        const token = emailOtp.value.trim();

        if (!pendingEmail) {

            tampilkanPesan(
                "otpMessage",
                "Silakan minta kode OTP terlebih dahulu!"
            );

            return;
        }

        if (!/^\d{8}$/.test(token)) {

            tampilkanPesan(
                "otpMessage",
                "Kode OTP harus terdiri dari 8 angka!"
            );

            return;
        }

        verifyEmailButton.disabled = true;
        verifyEmailButton.textContent = "MEMVERIFIKASI...";

        try {

            const { data, error } =
                await supabaseClient.auth.verifyOtp({
                    email: pendingEmail,
                    token: token,
                    type: "email_change"
                });

            if (error) throw error;

            let verifiedUser = data?.user;

            if (!verifiedUser) {

                const { data: userData, error: userError } =
                    await supabaseClient.auth.getUser();

                if (userError) throw userError;

                verifiedUser = userData?.user;
            }

            if (!verifiedUser) {

                throw new Error(
                    "Data akun belum tersedia. Silakan muat ulang halaman."
                );
            }

            currentUser = verifiedUser;

            profileEmail.textContent =
                currentUser.email || "-";

            tampilkanPesan(
                "otpMessage",
                "Email berhasil diperbarui!",
                true
            );

            accountStatus.textContent =
                "✓ Email Terverifikasi";

            document.getElementById("newEmail").value = "";

            emailOtp.value = "";

            otpVerification.style.display = "none";

            pendingEmail = "";

            tampilkanPesan("emailMessage", "");

            document.getElementById("emailButton").textContent =
                "Kirim Kode OTP";

        } catch (error) {

            tampilkanPesan(
                "otpMessage",
                "Verifikasi gagal: " + error.message
            );
        }

        verifyEmailButton.disabled = false;
        verifyEmailButton.textContent = "Verifikasi Email";
    });


    // ======================================
    // 9. GANTI PASSWORD
    // ======================================

    passwordForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const password =
            document.getElementById("newPassword").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        const button =
            document.getElementById("passwordButton");

        if (password.length < 6) {

            tampilkanPesan(
                "passwordMessage",
                "Password minimal 6 karakter!"
            );

            return;
        }

        if (password !== confirmPassword) {

            tampilkanPesan(
                "passwordMessage",
                "Konfirmasi password tidak sama!"
            );

            return;
        }

        button.disabled = true;
        button.textContent = "MENGUBAH...";

        try {

            const { error } =
                await supabaseClient.auth.updateUser({
                    password: password
                });

            if (error) throw error;

            tampilkanPesan(
                "passwordMessage",
                "Password berhasil diperbarui!",
                true
            );

            passwordForm.reset();

        } catch (error) {

            tampilkanPesan(
                "passwordMessage",
                "Gagal: " + error.message
            );
        }

        button.disabled = false;
        button.textContent = "Ganti Password";
    });


    // ======================================
    // 10. SALIN USER ID
    // ======================================

    copyID.addEventListener("click", async function () {

        const id = userID.value;

        if (!id) return;

        try {

            if (!navigator.clipboard?.writeText) {
                throw new Error("Clipboard tidak tersedia.");
            }

            await navigator.clipboard.writeText(id);

            copyID.innerHTML =
                '<i class="fa-solid fa-check"></i> Tersalin';

        } catch (error) {

            // Fallback: pilih teks agar pengguna bisa menyalin manual
            userID.focus();
            userID.select();

            copyID.textContent = "Salin manual";
        }
    });


    // ======================================
    // 11. LOGOUT
    // ======================================

    confirmLogout.addEventListener("click", async function () {

        confirmLogout.disabled = true;
        confirmLogout.textContent = "SEDANG KELUAR...";

        try {

            const hasil = await logoutAkun();

            if (!hasil.sukses) {
                throw new Error(hasil.pesan);
            }

            window.location.href = "../index.html";

        } catch (error) {

            alert("Logout gagal: " + error.message);

            confirmLogout.disabled = false;
            confirmLogout.textContent = "Ya, Keluar";
        }
    });


    // ======================================
    // 12. JALANKAN PROFIL
    // ======================================

    muatProfil();

});
