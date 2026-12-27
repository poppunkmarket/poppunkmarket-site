// ======================================
// POP PUNK MARKET ♡
// LOGIN & FORGOT PASSWORD
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const message = document.getElementById("message");
    const loginButton = document.getElementById("loginButton");
    const forgotPassword = document.getElementById("forgotPassword");

    // ==================================
    // LOGIN
    // ==================================

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        loginButton.disabled = true;
        loginButton.textContent = "MEMPROSES...";

        const result = await loginAkun(email, password);

        loginButton.disabled = false;
        loginButton.textContent = "LOGIN SEKARANG";

        if (!result.sukses) {
            message.textContent = result.pesan;
            return;
        }

        message.textContent = "Login berhasil!";

        const roleData = await cekRoleAkun();

        if (!roleData.sukses) {
            message.textContent = roleData.pesan;
            return;
        }

        if (roleData.role === "owner") {
            window.location.href = "../dashboard/dashboard owner.html";
        } else if (roleData.role === "admin") {
            window.location.href = "../dashboard/dashboard admin.html";
        } else {
            window.location.href = "../index.html";
        }

    });

    // ==================================
    // LUPA PASSWORD
    // ==================================

    forgotPassword.addEventListener("click", async function (event) {

        event.preventDefault();

        const email = emailInput.value.trim();

        if (!email) {
            message.textContent = "Masukkan email terlebih dahulu.";
            emailInput.focus();
            return;
        }

        forgotPassword.textContent = "Mengirim email...";

        const { error } = await supabaseClient.auth.resetPasswordForEmail(
            email,
            {
                redirectTo: window.location.origin +
                    window.location.pathname.replace(/[^/]*$/, "") +
                    "reset-password.html"
            }
        );

        forgotPassword.textContent = "Lupa Password?";

        if (error) {
            message.textContent =
                "Gagal mengirim email: " + error.message;
            return;
        }

        message.textContent =
            "Email pemulihan dikirim. Periksa kotak masuk email kamu.";

    });

});

// ======================================
// SELESAI
// ======================================