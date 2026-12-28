/* ==========================================
   POP PUNK MARKET ♡
   ORDER HISTORY JAVASCRIPT
   SUPABASE CONNECTION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const orderList = document.getElementById("orderList");
    const emptyOrders = document.getElementById("emptyOrders");
    const loginRequired = document.getElementById("loginRequired");
    const errorOrders = document.getElementById("errorOrders");
    const errorMessage = document.getElementById("errorMessage");

    const totalOrders = document.getElementById("totalOrders");
    const processingOrders = document.getElementById("processingOrders");
    const successOrders = document.getElementById("successOrders");

    const statusFilter = document.getElementById("statusFilter");
    const refreshOrders = document.getElementById("refreshOrders");
    const retryOrders = document.getElementById("retryOrders");

    let semuaPesanan = [];

    // FORMAT RUPIAH
    function formatRupiah(angka) {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0
        }).format(Number(angka) || 0);
    }

    // FORMAT TANGGAL
    function formatTanggal(tanggal) {
        if (!tanggal) return "-";

        return new Date(tanggal).toLocaleString("id-ID", {
            dateStyle: "medium",
            timeStyle: "short"
        });
    }

    // AMANKAN TEKS DARI DATABASE
    function escapeHTML(teks) {
        return String(teks ?? "").replace(/[&<>"']/g, karakter => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[karakter]);
    }

    // LABEL STATUS
    function labelStatus(status) {
        const daftar = {
            pending: "Pending",
            processing: "Processing",
            success: "Success",
            completed: "Completed",
            canceled: "Canceled"
        };

        return daftar[status] || status;
    }

    // TAMPILKAN PESANAN
    function tampilkanPesanan(data) {

        orderList.innerHTML = "";

        if (data.length === 0) {
            orderList.innerHTML = `
                <div class="loading">
                    Tidak ada pesanan dengan status ini.
                </div>
            `;
            return;
        }

        data.forEach(pesanan => {

            const status = String(pesanan.status || "pending")
                .toLowerCase();

            const kartu = document.createElement("article");

            kartu.className = "order-card";

            kartu.innerHTML = `
                <div class="order-top">
                    <span class="order-id">
                        Pesanan #${escapeHTML(pesanan.id)}
                    </span>

                    <span class="order-date">
                        ${escapeHTML(formatTanggal(pesanan.created_at))}
                    </span>
                </div>

                <h3 class="order-name">
                    ${escapeHTML(pesanan.service_name)}
                </h3>

                <div class="order-info">

                    <div class="info-item">
                        <span>Target</span>
                        <strong>${escapeHTML(pesanan.target)}</strong>
                    </div>

                    <div class="info-item">
                        <span>Jumlah</span>
                        <strong>${escapeHTML(pesanan.quantity)}</strong>
                    </div>

                </div>

                <div class="order-bottom">

                    <span class="order-price">
                        ${formatRupiah(pesanan.total_price)}
                    </span>

                    <span class="order-status status-${escapeHTML(status)}">
                        ${escapeHTML(labelStatus(status))}
                    </span>

                </div>
            `;

            orderList.appendChild(kartu);
        });
    }

    // STATISTIK
    function hitungStatistik() {

        totalOrders.textContent = semuaPesanan.length;

        processingOrders.textContent =
            semuaPesanan.filter(p =>
                String(p.status).toLowerCase() === "processing"
            ).length;

        successOrders.textContent =
            semuaPesanan.filter(p =>
                ["success", "completed"].includes(
                    String(p.status).toLowerCase()
                )
            ).length;
    }

    // FILTER STATUS
    function filterPesanan() {

        const filter = statusFilter.value;

        const hasil = filter === "all"
            ? semuaPesanan
            : semuaPesanan.filter(p =>
                String(p.status).toLowerCase() === filter
            );

        tampilkanPesanan(hasil);
    }

    // SEMBUNYIKAN SEMUA PESAN
    function sembunyikanPesan() {
        emptyOrders.style.display = "none";
        loginRequired.style.display = "none";
        errorOrders.style.display = "none";
        orderList.style.display = "flex";
    }

    // AMBIL DATA SUPABASE
    async function muatPesanan() {

        sembunyikanPesan();

        orderList.innerHTML = `
            <div class="loading">
                <i class="fa-solid fa-spinner fa-spin"></i>
                Memuat riwayat pesanan...
            </div>
        `;

        try {

            if (typeof supabaseClient === "undefined") {
                throw new Error("Koneksi Supabase belum tersedia. Periksa auth.js.");
            }

            const session = await cekLogin();

            if (!session) {

                orderList.style.display = "none";
                loginRequired.style.display = "block";

                semuaPesanan = [];
                hitungStatistik();

                return;
            }

            const { data, error } = await supabaseClient
                .from("pesanan")
                .select("*")
                .eq("user_id", session.user.id)
                .order("created_at", { ascending: false });

            if (error) {
                throw error;
            }

            semuaPesanan = data || [];

            hitungStatistik();

            if (semuaPesanan.length === 0) {

                orderList.style.display = "none";
                emptyOrders.style.display = "block";

                return;
            }

            filterPesanan();

        } catch (error) {

            console.error("Gagal memuat pesanan:", error);

            orderList.style.display = "none";
            errorOrders.style.display = "block";

            errorMessage.textContent =
                error.message || "Terjadi kesalahan saat mengambil data.";

        }
    }

    // EVENT FILTER
    statusFilter.addEventListener("change", filterPesanan);

    // EVENT REFRESH
    refreshOrders.addEventListener("click", muatPesanan);

    // EVENT COBA LAGI
    retryOrders.addEventListener("click", muatPesanan);

    // JALANKAN SAAT HALAMAN DIBUKA
    muatPesanan();

});