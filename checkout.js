import { supabase } from "./supabase.js";
import { games, packages } from "./games.js";

document.addEventListener("DOMContentLoaded", function () {
    const cartKey = "levelup_cart";
    const params = new URLSearchParams(window.location.search);

    function readArray(key, label) {
        const savedValue = localStorage.getItem(key);

        if (!savedValue) {
            return [];
        }

        let value;
        try {
            value = JSON.parse(savedValue);
        } catch (error) {
            if (error instanceof SyntaxError) {
                throw new Error(`${label} data is invalid.`);
            }
            throw error;
        }

        if (!Array.isArray(value)) {
            throw new TypeError(`${label} data must be a list.`);
        }

        return value;
    }

    function writeArray(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    function formatRupiah(price) {
        return "Rp" + Number(price).toLocaleString("id-ID");
    }

    function reportError(error) {
        window.alert(error instanceof Error ? error.message : "Terjadi kesalahan.");
    }

    function updateCartCount(count) {
        const cartCount = document.getElementById("cart-count");
        if (cartCount) {
            cartCount.textContent = count;
        }
    }

    const packageGrid = document.getElementById("package-grid");

    if (packageGrid) {
        const form = document.getElementById("topup-form");
        const gameName = document.getElementById("game-name");
        const detailMessage = document.getElementById("detail-message");
        const gameId = params.get("game");
        const selectedGame = games.find(game => game.id === gameId);
        const selectedPackages = selectedGame
            ? packages[selectedGame.id]
            : null;

        if (
            !selectedGame ||
            !Array.isArray(selectedPackages) ||
            selectedPackages.length === 0
        ) {
            if (detailMessage) {
                detailMessage.textContent =
                    "Game tidak ditemukan atau paket top up belum tersedia.";
                detailMessage.hidden = false;
            }
            if (form) {
                form.hidden = true;
            }
        } else if (form && gameName) {
            gameName.textContent = selectedGame.name;

            packageGrid.innerHTML = selectedPackages.map((item, index) => `
                <button
                    type="button"
                    class="package-option"
                    data-index="${index}"
                >
                    <strong>${item[0]}</strong>
                    <span>${formatRupiah(item[1])}</span>
                </button>
            `).join("");

            let selectedPackage = null;

            packageGrid.addEventListener("click", function (event) {
                const button = event.target.closest(".package-option");

                if (!button) {
                    return;
                }

                packageGrid.querySelectorAll(".package-option").forEach(item => {
                    item.classList.remove("selected");
                });
                button.classList.add("selected");

                const packageIndex = Number(button.dataset.index);
                selectedPackage = selectedPackages[packageIndex] || null;
            });

            form.addEventListener("submit", function (event) {
                event.preventDefault();

                const userId = document.getElementById("user-id").value.trim();
                const serverId = document.getElementById("server-id").value.trim();

                if (!userId) {
                    window.alert("Masukkan User ID terlebih dahulu.");
                    return;
                }

                if (!selectedPackage) {
                    window.alert("Pilih nominal terlebih dahulu.");
                    return;
                }

                let cart;
                try {
                    cart = readArray(cartKey, "Cart");
                } catch (error) {
                    reportError(error);
                    return;
                }

                cart.push({
                    gameId: selectedGame.id,
                    gameName: selectedGame.name,
                    package: selectedPackage[0],
                    price: selectedPackage[1],
                    userId,
                    serverId
                });

                try {
                    writeArray(cartKey, cart);
                } catch (error) {
                    reportError(error);
                    return;
                }

                updateCartCount(cart.length);
                window.alert("Berhasil ditambahkan ke keranjang!");
                window.location.href = "checkout.html";
            });
        }
    }

    const cartList = document.getElementById("cart-list");

    if (cartList) {
        function renderCart() {
            let cart;
            try {
                cart = readArray(cartKey, "Cart");
            } catch (error) {
                cartList.textContent = error.message;
                return;
            }

            cartList.replaceChildren();

            const totalElement = document.getElementById("cart-total");
            if (cart.length === 0) {
                const emptyMessage = document.createElement("p");
                emptyMessage.textContent = "Keranjang masih kosong.";
                cartList.appendChild(emptyMessage);
                if (totalElement) {
                    totalElement.textContent = formatRupiah(0);
                }
                updateCartCount(0);
                return;
            }

            cart.forEach((item, index) => {
                const cartItem = document.createElement("div");
                cartItem.className = "cart-item";

                const details = document.createElement("div");
                const name = document.createElement("h3");
                name.textContent = item.gameName;
                const packageName = document.createElement("p");
                packageName.textContent = item.package || item.packageName || "";
                const userId = document.createElement("p");
                userId.textContent = `User ID: ${item.userId}`;
                const price = document.createElement("strong");
                price.textContent = formatRupiah(item.price);

                details.append(name, packageName, userId, price);

                const removeButton = document.createElement("button");
                removeButton.type = "button";
                removeButton.dataset.remove = index;
                removeButton.textContent = "Hapus";

                cartItem.append(details, removeButton);
                cartList.appendChild(cartItem);
            });

            const total = cart.reduce(
                (sum, item) => sum + Number(item.price || 0),
                0
            );

            if (totalElement) {
                totalElement.textContent = formatRupiah(total);
            }
            updateCartCount(cart.length);
        }

        renderCart();

        cartList.addEventListener("click", function (event) {
            const button = event.target.closest("[data-remove]");

            if (!button) {
                return;
            }

            const index = Number(button.dataset.remove);
            let cart;

            try {
                cart = readArray(cartKey, "Cart");
            } catch (error) {
                reportError(error);
                return;
            }

            if (!Number.isInteger(index) || index < 0 || index >= cart.length) {
                return;
            }

            cart.splice(index, 1);

            try {
                writeArray(cartKey, cart);
            } catch (error) {
                reportError(error);
                return;
            }

            renderCart();
        });
    }

    

const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const submitButton = checkoutForm.querySelector(
            'button[type="submit"]'
        );

        if (submitButton) submitButton.disabled = true;

        try {
            const cart = readArray(cartKey, "Cart");

            if (cart.length === 0) {
                throw new Error("Keranjang masih kosong.");
            }

            const name = document.getElementById("buyer-name").value.trim();
            const email = document.getElementById("buyer-email").value.trim();

            if (!name || !email) {
                throw new Error("Nama dan email wajib diisi.");
            }

            const orderCode =
                "LV" + Date.now().toString().slice(-9);
            const paymentMethod = checkoutForm.querySelector(
                'input[name="payment"]:checked'
            )?.value;

            if (!paymentMethod) {
                throw new Error("Pilih metode pembayaran.");
            }

            const orderRows = cart.map(item => ({
                order_code: orderCode,
                customer_name: name,
                customer_email: email,
                game_name: item.gameName,
                user_id: item.userId,
                server_id: item.serverId || "",
                product_name: item.package,
                price: Number(item.price),
                payment_method: paymentMethod,
                payment_status: "pending",
                order_status: "pending"
            }));

            const { error } = await supabase
                .from("orders")
                .insert(orderRows);

            if (error) throw error;

            // Kosongkan keranjang setelah database berhasil menyimpan.
            writeArray(cartKey, []);

            window.location.href =
                "order-status.html?id=" +
                encodeURIComponent(orderCode);

        } catch (error) {
            console.error("Checkout error:", error);
            reportError(error);
        } finally {
            if (submitButton) submitButton.disabled = false;
        }
    });
}





const statusForm = document.getElementById("status-form");

if (statusForm) {
    statusForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const id = document
            .getElementById("order-id")
            .value.trim();

        const result = document.getElementById("order-result");

        if (!id) {
            result.textContent = "Masukkan kode pesanan.";
            return;
        }

        result.textContent = "Sedang mencari pesanan...";

        try {
            const { data, error } = await supabase.rpc(
                "get_order_status",
                { p_order_code: id }
            );

            if (error) throw error;

            result.replaceChildren();

            if (!data || data.length === 0) {
                result.textContent = "Pesanan tidak ditemukan.";
                return;
            }

            const firstOrder = data[0];

            const total = data.reduce(
                (sum, item) => sum + Number(item.price || 0),
                0
            );

            const heading = document.createElement("h2");
            heading.textContent = firstOrder.order_code;
            result.appendChild(heading);

            const details = [
                `Nama: ${firstOrder.customer_name}`,
                `Email: ${firstOrder.customer_email}`,
                `Game: ${firstOrder.game_name}`,
                `Produk: ${firstOrder.product_name}`,
                `User ID: ${firstOrder.user_id}`,
                `Status pembayaran: ${firstOrder.payment_status}`,
                `Status pesanan: ${firstOrder.order_status}`,
                `Total: ${formatRupiah(total)}`
            ];

            details.forEach(text => {
                const paragraph = document.createElement("p");
                paragraph.textContent = text;
                result.appendChild(paragraph);
            });

        } catch (error) {
            console.error("Order status error:", error);
            result.textContent =
                "Gagal mengambil pesanan: " + error.message;
        }
    });

    const orderId = params.get("id");
    const orderIdInput = document.getElementById("order-id");

    if (orderId && orderIdInput) {
        orderIdInput.value = orderId;
        statusForm.requestSubmit();
    }
}
});

