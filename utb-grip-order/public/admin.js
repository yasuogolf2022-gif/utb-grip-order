const statusLabels = {
  new: "新規",
  confirmed: "受付済み",
  working: "作業中",
  done: "完了",
  cancelled: "キャンセル",
};

const ordersEl = document.querySelector("#orders");
const refreshButton = document.querySelector("#refreshButton");
const csvButton = document.querySelector("#csvButton");
let orders = [];

const formatter = new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY" });

function orderTimingLabel(order) {
  if (order.orderTimingLabel) return order.orderTimingLabel;
  if (order.orderTiming === "asap") return "最短希望";
  if (order.orderTiming === "next15") return "直近の15日発注";
  return order.preferredDate || "";
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatDate(value) {
  return new Date(value).toLocaleString("ja-JP", { dateStyle: "short", timeStyle: "short" });
}

async function loadOrders() {
  const response = await fetch("/api/orders");
  if (response.status === 401) {
    location.href = "/admin-login.html";
    return;
  }
  orders = await response.json();
  renderOrders();
}

function renderOrders() {
  if (!orders.length) {
    ordersEl.innerHTML = `<p class="empty">注文はまだありません。</p>`;
    return;
  }

  ordersEl.innerHTML = "";
  orders.forEach((order) => {
    const card = document.createElement("article");
    card.className = "order-card";
    card.innerHTML = `
      <div class="order-head">
        <div>
          <div class="order-id">${order.id}</div>
          <div class="empty">${formatDate(order.createdAt)}</div>
        </div>
        <select class="status" data-id="${order.id}">
          ${Object.entries(statusLabels).map(([value, label]) => `<option value="${value}" ${order.status === value ? "selected" : ""}>${label}</option>`).join("")}
        </select>
      </div>
      <dl>
        <div><dt>お名前</dt><dd>${escapeHtml(order.customerName)}</dd></div>
        <div><dt>電話番号</dt><dd>${escapeHtml(order.phone)}</dd></div>
        <div><dt>注文予定</dt><dd>${escapeHtml(orderTimingLabel(order))}</dd></div>
        <div><dt>希望連絡時間帯</dt><dd>${escapeHtml(order.preferredTime)}</dd></div>
        <div><dt>交換本数</dt><dd>${order.clubCount}本</dd></div>
        <div><dt>合計目安</dt><dd>${formatter.format(order.totalEstimate)}</dd></div>
        <div><dt>決済</dt><dd>${order.payment}</dd></div>
      </dl>
      <ol class="order-items">
        ${order.items.map((item) => `<li>${escapeHtml(item.name)} ${escapeHtml(item.color)} ${escapeHtml(item.size)} x ${item.quantity}</li>`).join("")}
      </ol>
      ${order.notes ? `<p class="note">備考: ${escapeHtml(order.notes)}</p>` : ""}
    `;
    ordersEl.appendChild(card);
  });
}

ordersEl.addEventListener("change", async (event) => {
  const select = event.target.closest("[data-id]");
  if (!select) return;
  await fetch(`/api/orders/${encodeURIComponent(select.dataset.id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: select.value }),
  });
  await loadOrders();
});

function downloadCsv() {
  const header = ["受付番号", "状態", "受付日時", "名前", "電話", "メール", "注文予定", "希望連絡時間帯", "本数", "商品", "合計目安", "備考"];
  const rows = orders.map((order) => [
    order.id,
    statusLabels[order.status],
    formatDate(order.createdAt),
    order.customerName,
    order.phone,
    order.email,
    orderTimingLabel(order),
    order.preferredTime,
    order.clubCount,
    order.items.map((item) => `${item.name} ${item.color} x${item.quantity}`).join(" / "),
    order.totalEstimate,
    order.notes,
  ]);
  const csv = [header, ...rows]
    .map((row) => row.map((cell) => `"${String(cell || "").replaceAll('"', '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "utb-grip-orders.csv";
  link.click();
  URL.revokeObjectURL(url);
}

refreshButton.addEventListener("click", loadOrders);
csvButton.addEventListener("click", downloadCsv);
loadOrders();
