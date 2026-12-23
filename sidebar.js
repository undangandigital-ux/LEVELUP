
/* =================================
   LEVELUP - SIDEBAR NAVIGATION
   ADD-ON ONLY
================================= */

(function () {
    const sidebar = document.createElement("aside");

    sidebar.className = "levelup-sidebar";

    sidebar.innerHTML = `
        <a href="index.html" class="levelup-brand">
            LEVEL<span>UP</span>
        </a>

        <div class="levelup-menu-title">MENU UTAMA</div>

        <nav class="levelup-nav">
            <a href="index.html" data-page="home">
                <span class="nav-icon">⌂</span>
                Home
            </a>

            <a href="index.html#games" data-page="explore">
                <span class="nav-icon">🎮</span>
                Explore Games
            </a>

            <a href="pages/order-status.html" data-page="orders">
                <span class="nav-icon">▤</span>
                My Orders
            </a>

            <a href="pages/order-status.html" data-page="history">
                <span class="nav-icon">◷</span>
                Transaction History
            </a>

            <a href="#" data-page="wallet">
                <span class="nav-icon">▣</span>
                Wallet
            </a>

            <a href="#" data-page="support">
                <span class="nav-icon">◉</span>
                Support
            </a>
        </nav>

        <div class="levelup-sidebar-bottom">
            <a href="#" data-page="settings">
                <span class="nav-icon">⚙</span>
                Settings
            </a>
        </div>
    `;

    const overlay = document.createElement("div");
    overlay.className = "levelup-sidebar-overlay";

    const toggle = document.createElement("button");
    toggle.className = "levelup-sidebar-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Buka navigasi");
    toggle.innerHTML = "☰";

    document.body.appendChild(sidebar);
    document.body.appendChild(overlay);
    document.body.appendChild(toggle);

    document.body.classList.add("levelup-sidebar-enabled");

    function closeSidebar() {
        sidebar.classList.remove("open");
        overlay.classList.remove("show");
    }

    toggle.addEventListener("click", function () {
        sidebar.classList.toggle("open");
        overlay.classList.toggle("show");
    });

    overlay.addEventListener("click", closeSidebar);

    const currentPath = window.location.pathname.toLowerCase();

    let activePage = "home";

    if (currentPath.includes("order-status")) {
        activePage = "orders";
    } else if (currentPath.includes("checkout")) {
        activePage = "orders";
    } else if (currentPath.includes("topup")) {
        activePage = "explore";
    }

    sidebar.querySelectorAll("[data-page]").forEach(link => {
        if (link.dataset.page === activePage) {
            link.classList.add("active");
        }

        link.addEventListener("click", closeSidebar);
    });
})();
