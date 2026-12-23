
import { games } from "./games.js";

document.addEventListener("DOMContentLoaded", () => {
    const gamesGrid = document.getElementById("gamesGrid");
    const gameSearch = document.getElementById("gameSearch");
    const categoryButtons = document.querySelectorAll(".category-btn");

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    const themeToggle = document.getElementById("themeToggle");
    const currentYear = document.getElementById("currentYear");

    const THEME_KEY = "levelup-theme";
    let activeCategory = "all";
    let searchKeyword = "";

    // FORMAT RUPIAH
    function formatRupiah(price) {
        return "Rp" + Number(price).toLocaleString("id-ID");
    }

    // RENDER GAME
    function renderGames() {
        if (!gamesGrid) return;

        const filteredGames = games.filter(game => {
            const matchesCategory =
                activeCategory === "all" ||
                game.category === activeCategory;

            const matchesSearch =
                game.name.toLowerCase().includes(
                    searchKeyword.toLowerCase()
                );

            return matchesCategory && matchesSearch;
        });

        if (filteredGames.length === 0) {
            gamesGrid.innerHTML = `
                <div class="no-games">
                    <h3>Game tidak ditemukan</h3>
                    <p>Coba gunakan kata pencarian lain.</p>
                </div>
            `;
            return;
        }

        gamesGrid.innerHTML = filteredGames.map(game => `
            <article class="game-card">
                <div class="game-image">
                    <div class="game-fallback">
                        ${game.initial}
                    </div>

                    <img
                        src="${game.image}"
                        alt="${game.name}"
                        loading="lazy"
                        onerror="
                            this.style.display='none';
                            this.previousElementSibling.style.display='grid';
                        "
                    >

                    <span class="game-tag">${game.tag}</span>
                </div>

                <div class="game-info">
                    <h3>${game.name}</h3>
                    <p>${game.description}</p>

                    <div class="game-footer">
                        <span class="game-type">${game.type}</span>

                        <a
                            class="game-buy"
                            href="pages/game-detail.html?game=${encodeURIComponent(game.id)}"
                            aria-label="Top up ${game.name}"
                        >
                            TOP UP <span>↗</span>
                        </a>
                    </div>
                </div>
            </article>
        `).join("");
    }

    // SEARCH GAME
    if (gameSearch) {
        gameSearch.addEventListener("input", event => {
            searchKeyword = event.target.value.trim();
            renderGames();
        });
    }

    // FILTER KATEGORI
    categoryButtons.forEach(button => {
        button.addEventListener("click", () => {
            const category = button.dataset.category;

            if (!["all", "mobile", "pc"].includes(category)) {
                return;
            }

            categoryButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");
            activeCategory = category;

            renderGames();
        });
    });

    // MOBILE NAVIGATION
    function closeNavigation() {
        if (!navigation || !menuToggle) return;

        navigation.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    if (menuToggle && navigation) {
        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("show");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", closeNavigation);
        });

        document.addEventListener("click", event => {
            if (
                !navigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeNavigation();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeNavigation();
            }
        });
    }

    // DARK MODE / LIGHT MODE
    function applyTheme(theme) {
        const isLight = theme === "light";

        document.body.classList.toggle("light-theme", isLight);

        if (themeToggle) {
            themeToggle.textContent = isLight ? "☾" : "☼";
        }
    }

    const savedTheme = localStorage.getItem(THEME_KEY);
    applyTheme(savedTheme === "light" ? "light" : "dark");

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const isLight =
                document.body.classList.contains("light-theme");

            const nextTheme = isLight ? "dark" : "light";

            localStorage.setItem(THEME_KEY, nextTheme);
            applyTheme(nextTheme);
        });
    }

    // CART COUNT
    function updateCartCount() {
        const cartCount = document.getElementById("cart-count");
        if (!cartCount) return;

        try {
            const cart = JSON.parse(
                localStorage.getItem("levelup_cart") || "[]"
            );

            cartCount.textContent = Array.isArray(cart)
                ? cart.length
                : 0;
        } catch {
            cartCount.textContent = "0";
        }
    }

    // FOOTER YEAR
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    updateCartCount();
    renderGames();
});
