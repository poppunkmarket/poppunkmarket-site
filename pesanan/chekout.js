
/* ==========================================
   POP PUNK MARKET ♡
   CHECKOUT JAVASCRIPT
========================================== */

// ==========================================
// 1. AMBIL ELEMEN HTML
// ==========================================

const productName = document.getElementById("productName");
const productQuantity = document.getElementById("productQuantity");
const productPrice = document.getElementById("productPrice");
const totalPrice = document.getElementById("totalPrice");
const targetLink = document.getElementById("targetLink");
const orderButton = document.getElementById("orderButton");
const notice = document.getElementById("notice");

// ==========================================
// 2. AMBIL DATA PRODUK DARI URL
// ==========================================

const params = new URLSearchParams(window.location.search);

const namaProduk = params.get("produk") || "";
const jumlahProduk = Number(params.get("jumlah")) || 0;
const hargaProduk = Number(params.get("harga")) || 0;

// ==========================================
// 3. FORMAT RUPIAH
// ==========================================

function formatRupiah(value) {
    return "Rp" + value.toLocaleString("id-ID");
}

// ==========================================
// 4. TAMPILKAN DATA PRODUK
// ==========================================

productName.textContent = namaProduk || "Belum dipilih";

productQuantity.textContent =
    jumlahProduk.toLocaleString("id-ID");

productPrice.textContent =
    formatRupiah(hargaProduk);

totalPrice.textContent =
    formatRupiah(jumlahProduk * hargaProduk);

// ==========================================
// 5. NOTIFIKASI
// ==========================================

function tampilkanPesan(pesan, sukses = false) {
    notice.textContent = pesan;
    notice.style.color = sukses ? "#55e6a5" : "#ff55b8";
}

// ==========================================
// 6. BUAT PESANAN
// ==========================================

async function buatPesanan() {

    if (!namaProduk || jumlahProduk <= 0 || hargaProduk <= 0) {
        tampilkanPesan("Data produk belum lengkap.");
        return;
    }

    if (!targetLink.value.trim()) {
        tampilkanPesan("Masukkan link target terlebih dahulu.");
        targetLink.focus();
        return;
    }

    orderButton.disabled = true;
    orderButton.textContent = "Memproses...";

    try {

        const { data: sessionData, error: sessionError } =
            await supabaseClient.auth.getSession();

        if (sessionError) {
            throw sessionError;
        }

        const user = sessionData.session?.user;

        if (!user) {
            tampilkanPesan("Silakan login terlebih dahulu.");
            return;
        }

        const { error } = await supabaseClient
            .from("pesanan")
            .insert({
                user_id: user.id,
                service_name: namaProduk,
                target: targetLink.value.trim(),
                quantity: jumlahProduk,
                total_price: jumlahProduk * hargaProduk
            });

        if (error) {
            throw error;
        }

        tampilkanPesan(
            "Pesanan berhasil dibuat! ♡",
            true
        );

    } catch (error) {

        console.error("Checkout error:", error);

        tampilkanPesan(
            "Gagal membuat pesanan: " + error.message
        );

    } finally {

        orderButton.disabled = false;
        orderButton.textContent = "Buat Pesanan ♡";

    }
}

// ==========================================
// 7. TOMBOL CHECKOUT
// ==========================================

orderButton.addEventListener("click", buatPesanan);
