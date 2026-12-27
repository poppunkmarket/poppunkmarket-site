
// =====================================
// POP PUNK MARKET ♡
// SMM PANEL JAVASCRIPT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("POP PUNK SMM PANEL READY ♡");

    // =================================
    // SIDEBAR
    // =================================

    const menuBtn = document.getElementById("menuBtn");
    const closeBtn = document.getElementById("closeBtn");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");

    function openSidebar() {
        if (sidebar) sidebar.classList.add("active");
        if (overlay) overlay.classList.add("active");
    }

    function closeSidebar() {
        if (sidebar) sidebar.classList.remove("active");
        if (overlay) overlay.classList.remove("active");
    }

    if (menuBtn) menuBtn.addEventListener("click", openSidebar);
    if (closeBtn) closeBtn.addEventListener("click", closeSidebar);
    if (overlay) overlay.addEventListener("click", closeSidebar);

    if (sidebar) {
        sidebar.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeSidebar);
        });
    }

    // =================================
    // PANEL LAYANAN
    // =================================

    const categoryPanel = document.getElementById("categoryPanel");
    const serviceListPanel = document.getElementById("serviceListPanel");
    const serviceDetailPanel = document.getElementById("serviceDetailPanel");

    const selectedCategory = document.getElementById("selectedCategory");
    const serviceListTitle = document.getElementById("serviceListTitle");
    const serviceList = document.getElementById("serviceList");

    const detailName = document.getElementById("detailName");
    const detailDescription = document.getElementById("detailDescription");
    const detailPrice = document.getElementById("detailPrice");
    const detailMin = document.getElementById("detailMin");
    const detailMax = document.getElementById("detailMax");
    const detailTime = document.getElementById("detailTime");

    let currentCategory = "";
    let currentType = "";

    // =================================
    // DATA DEMO LAYANAN
    // Harga ini hanya contoh sementara.
    // Nanti diganti dengan data API asli.
    // =================================

    const services = {
        Instagram: {
            Followers: [
                {
                    name: "Instagram Followers",
                    description: "Layanan followers Instagram.",
                    price: 10000,
                    min: 100,
                    max: 10000,
                    time: "Menunggu data provider"
                }
            ],
            Likes: [
                {
                    name: "Instagram Likes",
                    description: "Layanan likes Instagram.",
                    price: 5000,
                    min: 100,
                    max: 10000,
                    time: "Menunggu data provider"
                }
            ],
            Views: [
                {
                    name: "Instagram Views",
                    description: "Layanan views Instagram.",
                    price: 3000,
                    min: 100,
                    max: 100000,
                    time: "Menunggu data provider"
                }
            ]
        },

        TikTok: {
            Followers: [
                {
                    name: "TikTok Followers",
                    description: "Layanan followers TikTok.",
                    price: 12000,
                    min: 100,
                    max: 10000,
                    time: "Menunggu data provider"
                }
            ],
            Likes: [
                {
                    name: "TikTok Likes",
                    description: "Layanan likes TikTok.",
                    price: 5000,
                    min: 100,
                    max: 100000,
                    time: "Menunggu data provider"
                }
            ],
            Views: [
                {
                    name: "TikTok Views",
                    description: "Layanan views TikTok.",
                    price: 2000,
                    min: 100,
                    max: 100000,
                    time: "Menunggu data provider"
                }
            ]
        },

        YouTube: {
            Subscribers: [
                {
                    name: "YouTube Subscribers",
                    description: "Layanan subscribers YouTube.",
                    price: 15000,
                    min: 100,
                    max: 10000,
                    time: "Menunggu data provider"
                }
            ],
            Likes: [
                {
                    name: "YouTube Likes",
                    description: "Layanan likes YouTube.",
                    price: 8000,
                    min: 100,
                    max: 10000,
                    time: "Menunggu data provider"
                }
            ],
            Views: [
                {
                    name: "YouTube Views",
                    description: "Layanan views YouTube.",
                    price: 3000,
                    min: 100,
                    max: 100000,
                    time: "Menunggu data provider"
                }
            ]
        }
    };

    // =================================
    // PILIH KATEGORI
    // =================================

    document.querySelectorAll(".category-card").forEach(function (card) {

        card.addEventListener("click", function () {

            currentCategory = card.dataset.category;

            if (!services[currentCategory]) return;

            if (selectedCategory) {
                selectedCategory.textContent = currentCategory;
            }

            if (categoryPanel) categoryPanel.hidden = false;
            if (serviceListPanel) serviceListPanel.hidden = true;
            if (serviceDetailPanel) serviceDetailPanel.hidden = true;

            if (categoryPanel) {
                categoryPanel.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // =================================
    // KEMBALI KE KATEGORI
    // =================================

    const backCategory = document.getElementById("backCategory");

    if (backCategory) {
        backCategory.addEventListener("click", function () {
            if (categoryPanel) categoryPanel.hidden = true;
            if (serviceListPanel) serviceListPanel.hidden = true;
            if (serviceDetailPanel) serviceDetailPanel.hidden = true;
        });
    }

    // =================================
    // PILIH JENIS LAYANAN
    // =================================

    document.querySelectorAll(".service-type").forEach(function (button) {

        button.addEventListener("click", function () {

            currentType = button.dataset.type;

            const selectedServices =
                services[currentCategory]?.[currentType];

            if (!selectedServices || !serviceList) return;

            if (serviceListTitle) {
                serviceListTitle.textContent =
                    currentCategory + " " + currentType;
            }

            serviceList.innerHTML = "";

            selectedServices.forEach(function (service, index) {

                const item = document.createElement("button");
                item.type = "button";
                item.className = "service-item";

                const name = document.createElement("strong");
                name.textContent = service.name;

                const price = document.createElement("span");
                price.textContent =
                    "Rp" + service.price.toLocaleString("id-ID") +
                    " / 1.000";

                item.appendChild(name);
                item.appendChild(price);

                item.addEventListener("click", function () {
                    showServiceDetail(service);
                });

                serviceList.appendChild(item);
            });

            if (serviceListPanel) serviceListPanel.hidden = false;
            if (serviceDetailPanel) serviceDetailPanel.hidden = true;

            if (serviceListPanel) {
                serviceListPanel.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // =================================
    // DETAIL LAYANAN
    // =================================

    function showServiceDetail(service) {

        if (detailName) detailName.textContent = service.name;
        if (detailDescription) {
            detailDescription.textContent = service.description;
        }
        if (detailPrice) {
            detailPrice.textContent =
                "Rp" + service.price.toLocaleString("id-ID") + " / 1.000";
        }
        if (detailMin) detailMin.textContent = service.min;
        if (detailMax) detailMax.textContent = service.max;
        if (detailTime) detailTime.textContent = service.time;

        if (serviceDetailPanel) serviceDetailPanel.hidden = false;

        if (serviceDetailPanel) {
            serviceDetailPanel.scrollIntoView({ behavior: "smooth" });
        }
    }

    // =================================
    // KEMBALI KE DAFTAR LAYANAN
    // =================================

    const backServices = document.getElementById("backServices");

    if (backServices) {
        backServices.addEventListener("click", function () {
            if (serviceDetailPanel) serviceDetailPanel.hidden = true;
            if (serviceListPanel) serviceListPanel.hidden = false;
        });
    }

});
