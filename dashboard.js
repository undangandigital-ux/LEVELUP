
import { supabase } from "./supabase.js";
import { protectAdminPage, logout } from "./auth.js";

const rupiah = value =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(value || 0);

const totalOrders = document.getElementById("totalOrders");
const pendingOrders = document.getElementById("pendingOrders");
const successOrders = document.getElementById("successOrders");
const ordersTable = document.getElementById("ordersTable");

function showTableMessage(message) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 8;
    cell.textContent = message;

    row.appendChild(cell);
    ordersTable.replaceChildren(row);
}

function formatStatus(status) {
    return String(status || "-")
        .replaceAll("_", " ")
        .toUpperCase();
}

function isPaymentComplete(status) {
    return ["paid", "success", "completed"].includes(
        String(status || "").toLowerCase()
    );
}

function createActionButton(label, className, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.className = className;
    button.addEventListener("click", () => onClick(button));
    return button;
}

async function updateOrder(order, changes, actionLabel, button) {
    const orderCode = String(order.order_code || "").trim();

    if (!orderCode) {
        window.alert("Kode pesanan tidak ditemukan.");
        return;
    }

    if (
        changes.order_status === "completed" &&
        !isPaymentComplete(order.payment_status)
    ) {
        window.alert(
            "Pembayaran belum diverifikasi. Tandai pembayaran lunas terlebih dahulu."
        );
        return;
    }

    if (!window.confirm(
        `Konfirmasi tindakan "${actionLabel}" untuk pesanan ${orderCode}?`
    )) {
        return;
    }

    button.disabled = true;

    try {
        const { data, error } = await supabase
            .from("orders")
            .update(changes)
            .eq("order_code", orderCode)
            .select("order_code");

        if (error) throw error;

        if (!data || data.length === 0) {
            throw new Error(
                "Tidak ada data yang diperbarui. Periksa izin UPDATE Admin di Supabase."
            );
        }

        await loadDashboard();
    } catch (error) {
        console.error("Update order error:", error);
        window.alert("Gagal memperbarui pesanan: " + error.message);
        button.disabled = false;
    }
}

function createActionCell(order) {
    const cell = document.createElement("td");
    const status = String(order.order_status || "").toLowerCase();
    const paymentComplete = isPaymentComplete(order.payment_status);
    const actions = document.createElement("div");
    actions.className = "order-actions";

    if (status !== "cancelled" && !paymentComplete) {
        actions.appendChild(createActionButton(
            "Tandai lunas",
            "btn-mark-paid",
            button => updateOrder(
                order,
                { payment_status: "paid" },
                "tandai pembayaran lunas",
                button
            )
        ));
    } else if (paymentComplete) {
        const paidLabel = document.createElement("span");
        paidLabel.textContent = "Lunas";
        actions.appendChild(paidLabel);
    }

    if (["completed", "success"].includes(status)) {
        const completedLabel = document.createElement("span");
        completedLabel.textContent = "Selesai";
        actions.appendChild(completedLabel);
    } else if (status === "cancelled") {
        const cancelledLabel = document.createElement("span");
        cancelledLabel.textContent = "Dibatalkan";
        actions.appendChild(cancelledLabel);
    } else {
        const completeButton = createActionButton(
            "Tandai selesai",
            "btn-mark-complete",
            button => updateOrder(
                order,
                { order_status: "completed" },
                "tandai pesanan selesai",
                button
            )
        );

        completeButton.disabled = !paymentComplete;

        if (!paymentComplete) {
            completeButton.title = "Tandai pembayaran lunas terlebih dahulu";
        }

        actions.appendChild(completeButton);
    }

    cell.appendChild(actions);
    return cell;
}

async function loadDashboard() {
    const allowed = await protectAdminPage();

    if (!allowed) return;

    document.getElementById("admin-content").hidden = false;

    const { data: orders, error } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        showTableMessage(`Gagal memuat pesanan: ${error.message}`);
        return;
    }

    if (!Array.isArray(orders)) {
        showTableMessage("Data pesanan tidak valid.");
        return;
    }

    const pending = orders.filter(order =>
        String(order.order_status || "").toLowerCase() === "pending"
    );

    const successful = orders.filter(order =>
        String(order.order_status || "").toLowerCase() === "completed"
    );

    totalOrders.textContent = orders.length;
    pendingOrders.textContent = pending.length;
    successOrders.textContent = successful.length;

    ordersTable.replaceChildren();

    if (orders.length === 0) {
        showTableMessage("Belum ada pesanan.");
        return;
    }

    orders.forEach(order => {
        const row = document.createElement("tr");

        const createdAt = order.created_at
            ? new Date(order.created_at)
            : null;

        const formattedDate =
            createdAt && !Number.isNaN(createdAt.getTime())
                ? createdAt.toLocaleString("id-ID")
                : "-";

        [
            order.order_code,
            order.customer_name,
            [order.game_name, order.product_name]
                .filter(Boolean)
                .join(" - "),
            rupiah(order.price),
            formatStatus(order.payment_status),
            formatStatus(order.order_status),
            formattedDate
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "-";
            row.appendChild(cell);
        });

        row.appendChild(createActionCell(order));

        ordersTable.appendChild(row);
    });
}

document.getElementById("logoutBtn").addEventListener(
    "click",
    async function () {
        const logoutButton = this;
        logoutButton.disabled = true;

        try {
            await logout();
        } catch (error) {
            logoutButton.disabled = false;
            window.alert("Logout gagal: " + error.message);
        }
    }
);

loadDashboard().catch(error => {
    console.error("Dashboard error:", error);
    showTableMessage(`Gagal memuat dashboard: ${error.message}`);
});
