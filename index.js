
/* =================================
   POP PUNK MARKET ♡
   MAIN JAVASCRIPT
================================= */

document.addEventListener("DOMContentLoaded", function () {

    console.log("POP PUNK MARKET READY ♡");

    // SIDEBAR
    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");
    const closeSidebar = document.getElementById("closeSidebar");

    function openMenu() {
        if (!sidebar) return;

        sidebar.classList.add("active");

        if (overlay) overlay.classList.add("active");
    }

    function closeMenu() {
        if (!sidebar) return;

        sidebar.classList.remove("active", "open", "show");

        if (overlay) {
            overlay.classList.remove("active", "show");
        }
    }

    if (menuBtn) menuBtn.addEventListener("click", openMenu);
    if (closeSidebar) closeSidebar.addEventListener("click", closeMenu);
    if (overlay) overlay.addEventListener("click", closeMenu);

    // MODE TERANG / GELAP
    const themeToggle = document.getElementById("themeToggle");

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            document.body.classList.toggle("light-mode");

            const isLight = document.body.classList.contains("light-mode");

            themeToggle.innerHTML = isLight
                ? '<i class="fa-solid fa-sun"></i> Mode Gelap'
                : '<i class="fa-solid fa-moon"></i> Mode Terang';
        });
    }

    // PROFIL PENGGUNA
    async function updateProfil() {
        const session = await cekLogin();

        const nama = document.querySelector(".profile-info h3");
        const status = document.querySelector(".profile-info p");
        const sambutan = document.querySelectorAll(".profile-info p")[1];
        const actions = document.querySelector(".profile-actions");

        if (!nama || !status || !sambutan || !actions) return;

        if (session) {
            const username = session.user.user_metadata?.username;

            nama.textContent = username || "Pengguna";
            status.textContent = "Status: Sudah Login";
            sambutan.textContent = session.user.email;

            actions.innerHTML = `
                <a href="form/profil.html">
                    <i class="fa-solid fa-user-gear"></i>
                    Kelola Profil
                </a>
            `;
        } else {
            nama.textContent = "Pengunjung";
            status.textContent = "Status: Belum Login";
            sambutan.textContent = "Selamat datang di POP PUNK MARKET!";

            actions.innerHTML = `
                <a href="login.html">Login</a>
                <a href="register.html">Daftar Akun</a>
            `;
        }
    }

    // INDIKATOR ROLE DAN MENU DASHBOARD
    async function tampilkanRole() {
        const indikator = document.getElementById("roleStatus");
        const dashboardLink = document.getElementById("dashboardLink");

        if (dashboardLink) {
            dashboardLink.hidden = true;
        }

        if (indikator) {
            indikator.textContent = "Memeriksa akun...";
        }

        try {
            const hasil = await cekRoleAkun();

            if (!hasil.sukses) {
                if (indikator) {
                    indikator.textContent = hasil.pesan;
                }
                return;
            }

            const role = hasil.role.toLowerCase();

            if (indikator) {
                indikator.textContent =
                    "ROLE AKUN: " + role.toUpperCase();
            }

            // TAMPILKAN DASHBOARD UNTUK OWNER DAN ADMIN
            if (
                dashboardLink &&
                (role === "owner" || role === "admin")
            ) {
                dashboardLink.hidden = false;
            }

        } catch (error) {
            if (indikator) {
                indikator.textContent = "Gagal memeriksa role akun";
            }

            console.error("Gagal memeriksa role:", error);
        }
    }

    updateProfil();
    tampilkanRole();

});
