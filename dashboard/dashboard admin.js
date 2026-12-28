
/* =================================
   POP PUNK MARKET ♡
   DASHBOARD ADMIN JAVASCRIPT
================================= */

document.addEventListener("DOMContentLoaded", async function () {

    // =================================
    // ELEMEN DASHBOARD
    // =================================

    const accountName = document.getElementById("accountName");
    const accountRole = document.getElementById("accountRole");
    const statusAkun = document.getElementById("statusAkun");

    const produkForm = document.getElementById("produkForm");
    const formProduk = document.getElementById("formProduk");

    const daftarProduk = document.getElementById("daftarProduk");
    const jumlahProduk = document.getElementById("jumlahProduk");
    const totalProduk = document.getElementById("totalProduk");

    const btnTambahProduk = document.getElementById("btnTambahProduk");
    const btnBatalProduk = document.getElementById("btnBatalProduk");

    const cariProduk = document.getElementById("cariProduk");
    const filterKategori = document.getElementById("filterKategori");

    const daftarSupplier = document.getElementById("daftarSupplier");
    const jumlahSupplier = document.getElementById("jumlahSupplier");
    const cariSupplier = document.getElementById("cariSupplier");
    const filterKategoriSupplier = document.getElementById("filterKategoriSupplier");
    const btnMuatSupplier = document.getElementById("btnMuatSupplier");

    let semuaProduk = [];
    let semuaSupplier = [];

    // =================================
    // SIDEBAR
    // =================================

    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    const closeSidebar = document.getElementById("closeSidebar");

    function tutupSidebar() {
        sidebar?.classList.remove("active");
        overlay?.classList.remove("active");
    }

    menuBtn?.addEventListener("click", function () {
        sidebar?.classList.add("active");
        overlay?.classList.add("active");
    });

    overlay?.addEventListener("click", tutupSidebar);
    closeSidebar?.addEventListener("click", tutupSidebar);

    sidebar?.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", tutupSidebar);
    });

    // =================================
    // FUNGSI BANTU
    // =================================

    function escapeHTML(teks) {
        return String(teks ?? "").replace(/[&<>"']/g, function (huruf) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[huruf];
        });
    }

    function formatRupiah(harga) {
        return Number(harga || 0).toLocaleString("id-ID");
    }

    function buatInputHidden(id) {
        let elemen = document.getElementById(id);

        if (!elemen && produkForm) {
            elemen = document.createElement("input");
            elemen.type = "hidden";
            elemen.id = id;
            produkForm.appendChild(elemen);
        }

        return elemen;
    }

    const produkId = buatInputHidden("produkId");

    // =================================
    // PEMERIKSAAN LOGIN DAN ROLE
    // =================================

    async function periksaAkses() {

        if (
            typeof supabaseClient === "undefined" ||
            typeof window.cekLogin !== "function" ||
            typeof window.cekRoleAkun !== "function"
        ) {
            tampilkanAksesDitolak(
                "Konfigurasi Supabase atau fungsi autentikasi tidak ditemukan."
            );
            return false;
        }

        try {

            const session = await window.cekLogin();

            if (!session) {
                tampilkanAksesDitolak(
                    "Kamu belum login. Silakan login terlebih dahulu."
                );
                return false;
            }

            const hasilRole = await window.cekRoleAkun();

            if (!hasilRole.sukses) {
                tampilkanAksesDitolak(
                    "Gagal memeriksa role akun: " + hasilRole.pesan
                );
                return false;
            }

            const role = String(hasilRole.role || "").toLowerCase();

            // Owner dan Admin boleh masuk selama pengembangan.
            if (!["owner", "admin"].includes(role)) {
                tampilkanAksesDitolak(
                    "Role akun kamu tidak memiliki izin membuka Dashboard Admin."
                );
                return false;
            }

            const { data: userData } =
                await supabaseClient.auth.getUser();

            const email = userData?.user?.email || "Pengguna";

            if (accountName) {
                accountName.textContent = email;
            }

            if (accountRole) {
                accountRole.textContent = role.toUpperCase();
            }

            if (statusAkun) {
                statusAkun.textContent = role.toUpperCase();
            }

            console.log("POP PUNK MARKET - LOGIN BERHASIL");
            console.log("ROLE AKUN:", role);

            return true;

        } catch (error) {

            console.error("AUTH ERROR:", error);

            tampilkanAksesDitolak(
                "Terjadi kesalahan saat memeriksa akun."
            );

            return false;
        }
    }

    function tampilkanAksesDitolak(pesan) {

        if (accountName) accountName.textContent = "Tidak tersedia";
        if (accountRole) accountRole.textContent = "Akses ditolak";
        if (statusAkun) statusAkun.textContent = "Tidak diizinkan";

        const main = document.querySelector(".dashboard-container");

        if (main) {
            main.innerHTML = `
                <section style="
                    padding:25px;
                    margin:25px auto;
                    max-width:600px;
                    text-align:center;
                    background:#24152a;
                    border:1px solid #ff55b8;
                    border-radius:15px;
                ">
                    <i class="fa-solid fa-lock"
                       style="font-size:40px;color:#ff55b8;"></i>

                    <h2>Akses Dashboard Ditolak</h2>

                    <p>${escapeHTML(pesan)}</p>

                    <button onclick="location.href='../index.html'">
                        Kembali ke Website
                    </button>
                </section>
            `;
        }

        if (sidebar) sidebar.style.display = "none";
        if (overlay) overlay.style.display = "none";
    }

    // =================================
    // FORM PRODUK
    // =================================

    function bukaForm() {

        if (!produkForm || !formProduk) return;

        produkForm.reset();

        if (produkId) produkId.value = "";

        const status = document.getElementById("statusProduk");
        const urutan = document.getElementById("urutanProduk");
        const judul = document.getElementById("judulFormProduk");

        if (status) status.checked = true;
        if (urutan) urutan.value = 0;
        if (judul) judul.textContent = "Tambah Produk";

        formProduk.hidden = false;
        formProduk.style.display = "block";

        formProduk.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    function tutupForm() {

        if (formProduk) {
            formProduk.hidden = true;
            formProduk.style.display = "none";
        }

        produkForm?.reset();

        if (produkId) produkId.value = "";
    }

    btnTambahProduk?.addEventListener("click", bukaForm);
    btnBatalProduk?.addEventListener("click", tutupForm);

    // =================================
    // MUAT PRODUK
    // =================================

    async function muatProduk() {

        if (!daftarProduk) return;

        daftarProduk.innerHTML = "<p>Memuat produk...</p>";

        const { data, error } = await supabaseClient
            .from("produk")
            .select("*")
            .order("sort_order", { ascending: true })
            .order("id", { ascending: false });

        if (error) {

            console.error("PRODUK ERROR:", error);

            daftarProduk.innerHTML =
                "<p>Gagal memuat produk: " +
                escapeHTML(error.message) + "</p>";

            return;
        }

        semuaProduk = data || [];

        tampilkanProduk();
        perbaruiKategoriProduk();

        if (totalProduk) {
            totalProduk.textContent = semuaProduk.length;
        }
    }

    // =================================
    // TAMPILKAN PRODUK
    // =================================

    function tampilkanProduk() {

        if (!daftarProduk) return;

        const kataKunci =
            (cariProduk?.value || "").toLowerCase();

        const kategoriDipilih =
            filterKategori?.value || "";

        const hasil = semuaProduk.filter(function (produk) {

            const cocokNama =
                (produk.name || "").toLowerCase().includes(kataKunci);

            const cocokKategori =
                !kategoriDipilih ||
                produk.category === kategoriDipilih;

            return cocokNama && cocokKategori;
        });

        if (jumlahProduk) {
            jumlahProduk.textContent = hasil.length + " Produk";
        }

        if (hasil.length === 0) {
            daftarProduk.innerHTML =
                "<p>Belum ada produk ditemukan.</p>";
            return;
        }

        daftarProduk.innerHTML = hasil.map(function (produk) {

            const gambar = produk.image_url
                ? `<img src="${escapeHTML(produk.image_url)}"
                    alt="${escapeHTML(produk.name)}"
                    style="width:65px;height:65px;
                    object-fit:cover;border-radius:10px;">`
                : `<i class="fa-solid fa-box"
                    style="font-size:30px;color:#ff55b8;"></i>`;

            return `
                <article class="product-item"
                    style="padding:15px;margin-bottom:12px;
                    border:1px solid rgba(255,85,184,.25);
                    border-radius:12px;">

                    <div style="display:flex;gap:12px;align-items:center;">

                        ${gambar}

                        <div style="flex:1;min-width:0;">
                            <h3>${escapeHTML(produk.name)}</h3>
                            <p>${escapeHTML(produk.category)}</p>
                            <p>Rp ${formatRupiah(produk.price)}</p>
                            <p>Status: ${produk.is_active ? "Aktif" : "Nonaktif"}</p>
                        </div>

                    </div>

                    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">

                        <button type="button"
                            data-action="edit"
                            data-id="${escapeHTML(produk.id)}">
                            <i class="fa-solid fa-pen"></i> Edit
                        </button>

                        <button type="button"
                            data-action="status"
                            data-id="${escapeHTML(produk.id)}">
                            ${produk.is_active ? "Nonaktifkan" : "Aktifkan"}
                        </button>

                        <button type="button"
                            data-action="delete"
                            data-id="${escapeHTML(produk.id)}">
                            <i class="fa-solid fa-trash"></i> Hapus
                        </button>

                    </div>

                </article>
            `;

        }).join("");
    }

    // =================================
    // FILTER KATEGORI PRODUK
    // =================================

    function perbaruiKategoriProduk() {

        if (!filterKategori) return;

        const kategoriLama = filterKategori.value;

        const kategori = [
            ...new Set(
                semuaProduk
                    .map(produk => produk.category)
                    .filter(Boolean)
            )
        ];

        filterKategori.innerHTML =
            '<option value="">Semua Kategori</option>';

        kategori.forEach(function (nama) {

            const option = document.createElement("option");
            option.value = nama;
            option.textContent = nama;

            filterKategori.appendChild(option);
        });

        filterKategori.value =
            kategori.includes(kategoriLama) ? kategoriLama : "";
    }

    cariProduk?.addEventListener("input", tampilkanProduk);
    filterKategori?.addEventListener("change", tampilkanProduk);

    // =================================
    // EDIT PRODUK
    // =================================

    function editProduk(id) {

        const produk = semuaProduk.find(function (item) {
            return String(item.id) === String(id);
        });

        if (!produk || !produkForm || !formProduk) return;

        if (produkId) produkId.value = produk.id;

        document.getElementById("namaProduk").value =
            produk.name || "";

        document.getElementById("kategoriProduk").value =
            produk.category || "";

        document.getElementById("serviceId").value =
            produk.service_id || "";

        document.getElementById("hargaProduk").value =
            produk.price || 0;

        document.getElementById("deskripsiProduk").value =
            produk.description || "";

        document.getElementById("gambarProduk").value =
            produk.image_url || "";

        const urutan = document.getElementById("urutanProduk");
        const status = document.getElementById("statusProduk");
        const judul = document.getElementById("judulFormProduk");

        if (urutan) urutan.value = produk.sort_order || 0;
        if (status) status.checked = produk.is_active;
        if (judul) judul.textContent = "Edit Produk";

        formProduk.hidden = false;
        formProduk.style.display = "block";

        formProduk.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    // =================================
    // SIMPAN PRODUK
    // =================================

    produkForm?.addEventListener("submit", async function (event) {

        event.preventDefault();

        const id = produkId?.value || "";

        const harga = Number(
            document.getElementById("hargaProduk").value
        );

        if (!Number.isFinite(harga) || harga < 0) {
            alert("Harga produk tidak valid.");
            return;
        }

        const status = document.getElementById("statusProduk");
        const urutan = document.getElementById("urutanProduk");

        const dataProduk = {

            name: document.getElementById("namaProduk").value.trim(),

            category: document.getElementById("kategoriProduk").value.trim(),

            service_id:
                document.getElementById("serviceId").value.trim() || null,

            price: harga,

            description:
                document.getElementById("deskripsiProduk").value.trim() || null,

            image_url:
                document.getElementById("gambarProduk").value.trim() || null,

            sort_order: Number(urutan?.value || 0),

            is_active: status ? status.checked : true
        };

        const tombol = produkForm.querySelector('[type="submit"]');

        if (tombol) {
            tombol.disabled = true;
            tombol.textContent = "Menyimpan...";
        }

        try {

            let hasil;

            if (id) {

                hasil = await supabaseClient
                    .from("produk")
                    .update(dataProduk)
                    .eq("id", id);

            } else {

                hasil = await supabaseClient
                    .from("produk")
                    .insert([dataProduk]);
            }

            if (hasil.error) throw hasil.error;

            alert(
                id
                    ? "Produk berhasil diperbarui ♡"
                    : "Produk berhasil ditambahkan ♡"
            );

            tutupForm();
            await muatProduk();

        } catch (error) {

            console.error("SIMPAN PRODUK ERROR:", error);
            alert("Gagal menyimpan produk: " + error.message);

        } finally {

            if (tombol) {
                tombol.disabled = false;
                tombol.innerHTML =
                    '<i class="fa-solid fa-floppy-disk"></i> Simpan Produk';
            }
        }
    });

    // =================================
    // AKSI PRODUK
    // =================================

    daftarProduk?.addEventListener("click", async function (event) {

        const tombol = event.target.closest("button[data-action]");

        if (!tombol) return;

        const id = tombol.dataset.id;
        const aksi = tombol.dataset.action;

        if (aksi === "edit") {
            editProduk(id);
            return;
        }

        const produk = semuaProduk.find(item =>
            String(item.id) === String(id)
        );

        if (!produk) return;

        if (aksi === "status") {

            const { error } = await supabaseClient
                .from("produk")
                .update({ is_active: !produk.is_active })
                .eq("id", id);

            if (error) {
                alert("Gagal mengubah status: " + error.message);
                return;
            }

            await muatProduk();
        }

        if (aksi === "delete") {

            if (!confirm('Yakin ingin menghapus "' + produk.name + '"?')) {
                return;
            }

            const { error } = await supabaseClient
                .from("produk")
                .delete()
                .eq("id", id);

            if (error) {
                alert("Gagal menghapus produk: " + error.message);
                return;
            }

            alert("Produk berhasil dihapus ♡");
            await muatProduk();
        }
    });

    // =================================
    // MUAT SUPPLIER SMM
    // =================================

    async function muatSupplier() {

        if (!daftarSupplier) return;

        daftarSupplier.innerHTML =
            "<p>Memuat layanan supplier...</p>";

        if (jumlahSupplier) {
            jumlahSupplier.textContent = "Memuat...";
        }

        const { data, error } = await supabaseClient
            .from("supplier_services")
            .select("*")
            .order("category", { ascending: true })
            .order("name", { ascending: true });

        if (error) {

            console.error("SUPPLIER ERROR:", error);

            daftarSupplier.innerHTML =
                "<p>Gagal memuat supplier: " +
                escapeHTML(error.message) + "</p>";

            if (jumlahSupplier) {
                jumlahSupplier.textContent = "Gagal memuat layanan";
            }

            return;
        }

        semuaSupplier = data || [];

        perbaruiKategoriSupplier();
        tampilkanSupplier();
    }

    // =================================
    // FILTER KATEGORI SUPPLIER
    // =================================

    function perbaruiKategoriSupplier() {

        if (!filterKategoriSupplier) return;

        const kategoriLama = filterKategoriSupplier.value;

        const kategori = [
            ...new Set(
                semuaSupplier
                    .map(item => item.category)
                    .filter(Boolean)
            )
        ];

        filterKategoriSupplier.innerHTML =
            '<option value="">Semua Kategori</option>';

        kategori.forEach(function (nama) {

            const option = document.createElement("option");
            option.value = nama;
            option.textContent = nama;
filterKategoriSupplier.appendChild(option);
});

filterKategoriSupplier.value =
    kategori.includes(kategoriLama) ? kategoriLama : "";
}

// =================================
// TAMPILKAN SUPPLIER
// =================================

function tampilkanSupplier() {

    if (!daftarSupplier) return;

    const kataKunci =
        (cariSupplier?.value || "").toLowerCase();

    const kategoriDipilih =
        filterKategoriSupplier?.value || "";

    const hasil = semuaSupplier.filter(function (item) {

        const cocokNama =
            (item.name || "").toLowerCase().includes(kataKunci);

        const cocokID =
            String(item.service_id || "").includes(kataKunci);

        const cocokKategori =
            !kategoriDipilih ||
            item.category === kategoriDipilih;

        return (cocokNama || cocokID) && cocokKategori;
    });

    if (jumlahSupplier) {
        jumlahSupplier.textContent =
            hasil.length + " dari " + semuaSupplier.length + " layanan";
    }

    if (hasil.length === 0) {
        daftarSupplier.innerHTML =
            "<p>Layanan tidak ditemukan.</p>";
        return;
    }

    daftarSupplier.innerHTML = hasil.map(function (item) {

        return `
            <article class="supplier-item"
                data-service-id="${escapeHTML(item.service_id)}"
                style="padding:15px;margin-bottom:12px;
                border:1px solid rgba(255,85,184,.25);
                border-radius:12px;">

                <h3>${escapeHTML(item.name)}</h3>

                <p>Kategori: ${escapeHTML(item.category || "-")}</p>
                <p>Service ID: ${escapeHTML(item.service_id)}</p>
                <p>Harga Supplier: Rp ${formatRupiah(item.supplier_price)}</p>

                <label>Harga Jual (Rp)</label>

                <input
                    type="number"
                    class="harga-jual"
                    min="0"
                    value="${Number(item.selling_price || 0)}"
                >

                <label>
                    <input
                        type="checkbox"
                        class="pilih-supplier"
                        ${item.is_selected ? "checked" : ""}
                    >
                    Gunakan layanan ini
                </label>

                <label>
                    <input
                        type="checkbox"
                        class="aktif-supplier"
                        ${item.is_active ? "checked" : ""}
                    >
                    Aktif
                </label>

                <button type="button" data-action="save-supplier">
                    Simpan Pengaturan
                </button>

            </article>
        `;

    }).join("");
}

// =================================
// EVENT FILTER SUPPLIER
// =================================

cariSupplier?.addEventListener("input", tampilkanSupplier);

filterKategoriSupplier?.addEventListener(
    "change",
    tampilkanSupplier
);

btnMuatSupplier?.addEventListener("click", muatSupplier);


// =================================
// SIMPAN PENGATURAN SUPPLIER
// =================================

daftarSupplier?.addEventListener("click", async function (event) {

    const tombol = event.target.closest(
        '[data-action="save-supplier"]'
    );

    if (!tombol) return;

    const kartu = tombol.closest(".supplier-item");

    if (!kartu) return;

    const serviceId = kartu.dataset.serviceId;

    const hargaInput = kartu.querySelector(".harga-jual");
    const pilihanInput = kartu.querySelector(".pilih-supplier");
    const aktifInput = kartu.querySelector(".aktif-supplier");

    const hargaJual = Number(hargaInput.value);

    if (!Number.isFinite(hargaJual) || hargaJual < 0) {
        alert("Harga jual tidak valid.");
        return;
    }

    tombol.disabled = true;
    tombol.textContent = "Menyimpan...";

    const { error } = await supabaseClient
        .from("supplier_services")
        .update({
            selling_price: hargaJual,
            is_selected: pilihanInput.checked,
            is_active: aktifInput.checked
        })
        .eq("service_id", serviceId);

    if (error) {
        console.error("SIMPAN SUPPLIER ERROR:", error);
        alert("Gagal menyimpan: " + error.message);
    } else {
        alert("Pengaturan supplier berhasil disimpan ♡");
        await muatSupplier();
    }

    tombol.disabled = false;
    tombol.textContent = "Simpan Pengaturan";
});

// =================================
// MULAI DASHBOARD
// =================================

const aksesDiizinkan = await periksaAkses();

if (aksesDiizinkan) {

    console.log("DASHBOARD ADMIN BERHASIL DIMUAT ♡");

    await Promise.all([
        muatProduk(),
        muatSupplier()
    ]);

} else {

    console.warn("AKSES DASHBOARD DITOLAK");
}

});