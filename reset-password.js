document.addEventListener("DOMContentLoaded", async function () {
    const form = document.getElementById("resetForm");
    const message = document.getElementById("message");
    const button = document.getElementById("resetButton");

    const { data, error } = await supabaseClient.auth.getSession();

    if (error || !data.session) {
        message.textContent = "Tautan reset tidak valid atau sudah kedaluwarsa. Silakan minta email reset baru.";
        form.style.display = "none";
        return;
    }

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const password = document.getElementById("newPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password.length < 8) {
            message.textContent = "Password minimal 8 karakter.";
            return;
        }

        if (password !== confirmPassword) {
            message.textContent = "Konfirmasi password tidak cocok.";
            return;
        }

        button.disabled = true;
        button.textContent = "MENYIMPAN...";

        const { error } = await supabaseClient.auth.updateUser({
            password: password
        });

        if (error) {
            message.textContent = "Gagal mengubah password: " + error.message;
            button.disabled = false;
            button.textContent = "SIMPAN PASSWORD BARU";
            return;
        }

        message.textContent = "Password berhasil diubah! Silakan kembali ke halaman login.";
        form.style.display = "none";
    });
});