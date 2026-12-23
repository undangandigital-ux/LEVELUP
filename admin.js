import { logout, protectAdminPage } from "../js/auth.js";

document.addEventListener("DOMContentLoaded", function () {
    protectAdminPage().then(isAdminUser => {
        if (!isAdminUser) {
            return;
        }

        document.getElementById("admin-content").hidden = false;
        const logoutButton = document.getElementById("admin-logout");
        logoutButton.hidden = false;
        logoutButton.addEventListener("click", async function () {
            logoutButton.disabled = true;

            try {
                await logout();
            } catch (error) {
                logoutButton.disabled = false;
                window.alert(error.message);
            }
        });

        renderDashboard();
    });
});

function renderDashboard() {
    const ordersTable = document.getElementById("orders-table");
    const totalOrders = document.getElementById("total-orders");
    const totalIncome = document.getElementById("total-income");

    function showError(message) {
        ordersTable.textContent = message;
    }

    let orders;
    try {
        orders = JSON.parse(localStorage.getItem("levelup_orders") || "[]");
    } catch (error) {
        if (error instanceof SyntaxError) {
            showError("Data pesanan tersimpan tidak valid.");
            return;
        }
        throw error;
    }

    if (!Array.isArray(orders)) {
        showError("Data pesanan tersimpan tidak valid.");
        return;
    }

    if (orders.some(order => !order || typeof order !== "object")) {
        showError("Data pesanan berisi entri yang tidak valid.");
        return;
    }

    function formatRupiah(value) {
        return "Rp" + Number(value).toLocaleString("id-ID");
    }

    totalOrders.textContent = orders.length;
    totalIncome.textContent = formatRupiah(
        orders.reduce((sum, order) => sum + Number(order.total || 0), 0)
    );

    if (orders.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "Belum ada pesanan.";
        ordersTable.appendChild(emptyMessage);
        return;
    }

    const wrapper = document.createElement("div");
    wrapper.className = "orders-table-wrap";

    const table = document.createElement("table");
    const heading = document.createElement("thead");
    const headingRow = document.createElement("tr");

    ["Kode", "Nama", "Game", "Total", "Status"].forEach(label => {
        const cell = document.createElement("th");
        cell.scope = "col";
        cell.textContent = label;
        headingRow.appendChild(cell);
    });

    heading.appendChild(headingRow);
    table.appendChild(heading);

    const body = document.createElement("tbody");

    orders.forEach(order => {
        const row = document.createElement("tr");
        const itemsLabel = Array.isArray(order.items)
            ? order.items
                .map(item => item && item.gameName)
                .filter(Boolean)
                .join(", ")
            : "-";
        const values = [
            order.orderId || "-",
            order.name || "-",
            itemsLabel || "-",
            formatRupiah(order.total || 0),
            order.status || "-"
        ];

        values.forEach((value, index) => {
            const cell = document.createElement("td");
            cell.textContent = value;
            if (index === 0) {
                cell.className = "order-code";
            }
            row.appendChild(cell);
        });

        body.appendChild(row);
    });

    table.appendChild(body);
    wrapper.appendChild(table);
    ordersTable.appendChild(wrapper);
}