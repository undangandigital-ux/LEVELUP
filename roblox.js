const cards = document.querySelectorAll(".robux-card");
const userId = document.getElementById("userId");
const serverId = document.getElementById("serverId");
const serverGroup = document.getElementById("serverGroup");
const selectedProduct = document.getElementById("selectedProduct");
const totalPrice = document.getElementById("totalPrice");
const checkoutBtn = document.getElementById("checkoutBtn");

let selectedItem = null;

const gameName = document.body.dataset.game;
const serverRequired = document.body.dataset.serverRequired === "true";

if (serverGroup && !serverRequired) {
    serverGroup.style.display = "none";
}

const formatRupiah = value =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(value);

cards.forEach(card => {
    card.addEventListener("click", () => {
        cards.forEach(item => item.classList.remove("active"));
        card.classList.add("active");

        selectedItem = {
            product: card.dataset.product,
            price: Number(card.dataset.price)
        };

        selectedProduct.textContent = selectedItem.product;
        totalPrice.textContent = formatRupiah(selectedItem.price);
    });
});

checkoutBtn.addEventListener("click", () => {
    const playerId = userId.value.trim();
    const server = serverId?.value.trim() || "";

    if (!playerId) {
        window.alert("Masukkan User ID terlebih dahulu!");
        userId.focus();
        return;
    }

    if (!/^\d+$/.test(playerId)) {
        window.alert("Roblox User ID harus berupa angka!");
        userId.focus();
        return;
    }

    if (serverRequired && !server) {
        window.alert("Masukkan Server ID atau Tagline!");
        serverId.focus();
        return;
    }

    if (!selectedItem) {
        window.alert("Silakan pilih nominal produk!");
        return;
    }

    if (!Number.isFinite(selectedItem.price) || selectedItem.price <= 0) {
        window.alert("Harga produk tidak valid!");
        return;
    }

    try {
        const savedCart = localStorage.getItem("levelup_cart");
        const cart = savedCart ? JSON.parse(savedCart) : [];

        if (!Array.isArray(cart)) {
            throw new TypeError("Data keranjang tidak valid.");
        }

        cart.push({
            gameId: "roblox",
            gameName,
            package: selectedItem.product,
            price: selectedItem.price,
            userId: playerId,
            serverId: server
        });

        localStorage.setItem("levelup_cart", JSON.stringify(cart));
    } catch (error) {
        console.error("Roblox checkout error:", error);
        window.alert("Gagal menyimpan pesanan ke keranjang.");
        return;
    }

    window.location.href = "../pages/checkout.html";
});
