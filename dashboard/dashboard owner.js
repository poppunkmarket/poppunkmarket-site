
// ======================================
// POP PUNK MARKET ♡
// OWNER DASHBOARD JAVASCRIPT
// ======================================

document.addEventListener("DOMContentLoaded", async function () {

    const marginInput = document.getElementById("marginInput");
    const currentMargin = document.getElementById("currentMargin");
    const marginMessage = document.getElementById("marginMessage");
    const saveMarginBtn = document.getElementById("saveMarginBtn");
    const logoutBtn = document.getElementById("logoutBtn");

    // ==================================
    // CEK LOGIN DAN ROLE OWNER
    // ==================================

    const session = await window.cekLogin();

    if (!session) {
        alert("Silakan login terlebih dahulu.");
        window.location.href = "../index.html";
        return;
    }

    const roleData = await window.cekRoleAkun();

    if (!roleData.sukses || roleData.role !== "owner") {
        alert("Akses ditolak! Halaman ini khusus Owner.");
        window.location.href = "../index.html";
        return;
    }

    // ==================================
    // AMBIL PENGATURAN MARGIN
    // ==================================

    async function loadMargin() {

        const { data, error } = await supabaseClient
            .from("store_settings")
            .select("margin_percent")
            .eq("id", 1)
            .single();

        if (error) {
            marginMessage.textContent =
                "Gagal mengambil margin: " + error.message;
            return;
        }

        marginInput.value = data.margin_percent;
        currentMargin.textContent = data.margin_percent + "%";

        marginMessage.textContent =
            "Margin saat ini: " + data.margin_percent + "%";
    }

    await loadMargin();

    // ==================================
    // SIMPAN MARGIN OWNER
    // ==================================

    saveMarginBtn.addEventListener("click", async function () {

        const margin = Number(marginInput.value);

        if (
            !Number.isFinite(margin) ||
            margin < 0 ||
            margin > 100
        ) {
            alert("Margin harus antara 0 sampai 100 persen.");
            return;
        }

        saveMarginBtn.disabled = true;
        saveMarginBtn.textContent = "Menyimpan...";

        const { error } = await supabaseClient
            .from("store_settings")
            .update({
                margin_percent: margin,
                updated_at: new Date().toISOString()
            })
            .eq("id", 1);

        saveMarginBtn.disabled = false;
        saveMarginBtn.innerHTML =
            '<i class="fa-solid fa-floppy-disk"></i> Simpan Margin';

        if (error) {
            marginMessage.textContent =
                "Gagal menyimpan: " + error.message;
            return;
        }

        currentMargin.textContent = margin + "%";

        marginMessage.textContent =
            "Margin berhasil disimpan: " + margin + "%";

        alert("Pengaturan margin berhasil disimpan!");
    });

    // ==================================
    // LOGOUT
    // ==================================

    logoutBtn.addEventListener("click", async function () {

        const result = await window.logoutAkun();

        if (!result.sukses) {
            alert("Gagal logout: " + result.pesan);
            return;
        }

        window.location.href = "../index.html";
    });

    // ==================================
    // SIDEBAR MOBILE
    // ==================================

    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("sidebar");

    menuBtn.addEventListener("click", function () {
        sidebar.classList.toggle("active");
    });

});

// ======================================
// SELESAI
// ======================================