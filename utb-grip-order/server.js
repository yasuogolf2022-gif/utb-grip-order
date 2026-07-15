const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const PORT = process.env.PORT || 4321;
const PUBLIC_DIR = path.join(__dirname, "public");
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");
const sessions = new Map();

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(ORDERS_FILE)) fs.writeFileSync(ORDERS_FILE, "[]\n", "utf8");
  if (!fs.existsSync(SETTINGS_FILE)) {
    fs.writeFileSync(
      SETTINGS_FILE,
      JSON.stringify(
        {
          memberPassword: "utb-member",
          adminPassword: "utb-admin",
          sessionSecret: Math.random().toString(36).slice(2) + Date.now().toString(36),
        },
        null,
        2,
      ) + "\n",
      "utf8",
    );
  }
}

function readOrders() {
  ensureStore();
  return JSON.parse(fs.readFileSync(ORDERS_FILE, "utf8"));
}

function readSettings() {
  ensureStore();
  const fileSettings = JSON.parse(fs.readFileSync(SETTINGS_FILE, "utf8"));
  return {
    memberPassword: process.env.MEMBER_PASSWORD || fileSettings.memberPassword,
    adminPassword: process.env.ADMIN_PASSWORD || fileSettings.adminPassword,
    sessionSecret: process.env.SESSION_SECRET || fileSettings.sessionSecret,
  };
}

function writeOrders(orders) {
  ensureStore();
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2) + "\n", "utf8");
}

function getCookies(req) {
  return Object.fromEntries(
    String(req.headers.cookie || "")
      .split(";")
      .map((cookie) => cookie.trim().split("="))
      .filter((parts) => parts.length === 2),
  );
}

function getSession(req) {
  const token = getCookies(req).utb_session;
  if (!token) return null;
  return sessions.get(token) || null;
}

function hasRole(req, role) {
  const session = getSession(req);
  if (!session) return false;
  if (role === "member") return session.role === "member" || session.role === "admin";
  return session.role === role;
}

function createSession(res, role) {
  const token = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  sessions.set(token, { role, createdAt: Date.now() });
  res.setHeader("Set-Cookie", `utb_session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=86400`);
}

function clearSession(req, res) {
  const token = getCookies(req).utb_session;
  if (token) sessions.delete(token);
  res.setHeader("Set-Cookie", "utb_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0");
}

function redirect(res, location) {
  res.writeHead(302, { Location: location, "Cache-Control": "no-store" });
  res.end();
}

function denyJson(res) {
  sendJson(res, 401, { error: "login_required" });
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        req.destroy();
        reject(new Error("Request too large"));
      }
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

function validateOrder(order) {
  const required = ["customerName", "phone", "clubCount", "orderTiming", "items"];
  const missing = required.filter((key) => !order[key]);
  if (missing.length) return `未入力の項目があります: ${missing.join(", ")}`;
  if (!Array.isArray(order.items) || order.items.length === 0) return "グリップを1つ以上選択してください。";
  if (Number(order.clubCount) < 1 || Number(order.clubCount) > 14) return "交換本数は1から14本で入力してください。";
  if (!["next15", "asap"].includes(order.orderTiming)) return "注文予定を選択してください。";
  return null;
}

function createOrder(input) {
  const now = new Date();
  const cleanItems = input.items.map((item) => ({
    id: String(item.id || ""),
    name: String(item.name || ""),
    color: String(item.color || ""),
    size: String(item.size || ""),
    unitPrice: Number(item.unitPrice || 0),
    quantity: Number(item.quantity || 1),
  }));

  const subtotal = cleanItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const workFee = Number(input.clubCount || 0) * 330;

  return {
    id: `UTB-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
    createdAt: now.toISOString(),
    status: "new",
    customerName: String(input.customerName || "").trim(),
    phone: String(input.phone || "").trim(),
    email: String(input.email || "").trim(),
    clubCount: Number(input.clubCount || 0),
    orderTiming: String(input.orderTiming || "").trim(),
    orderTimingLabel: input.orderTiming === "asap" ? "最短希望" : "直近の15日発注",
    preferredDate: String(input.preferredDate || "").trim(),
    preferredTime: String(input.preferredTime || "").trim(),
    notes: String(input.notes || "").trim(),
    items: cleanItems,
    subtotal,
    workFee,
    totalEstimate: subtotal + workFee,
    payment: "店頭決済",
  };
}

async function handleApi(req, res, pathname) {
  if (req.method === "POST" && pathname === "/api/login") {
    const body = JSON.parse(await readBody(req));
    if (String(body.password || "") === readSettings().memberPassword) {
      createSession(res, "member");
      sendJson(res, 200, { ok: true });
    } else {
      sendJson(res, 401, { error: "password_incorrect" });
    }
    return;
  }

  if (req.method === "POST" && pathname === "/api/admin-login") {
    const body = JSON.parse(await readBody(req));
    if (String(body.password || "") === readSettings().adminPassword) {
      createSession(res, "admin");
      sendJson(res, 200, { ok: true });
    } else {
      sendJson(res, 401, { error: "password_incorrect" });
    }
    return;
  }

  if (req.method === "POST" && pathname === "/api/logout") {
    clearSession(req, res);
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === "GET" && pathname === "/api/orders") {
    if (!hasRole(req, "admin")) {
      denyJson(res);
      return;
    }
    sendJson(res, 200, readOrders().sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
    return;
  }

  if (req.method === "POST" && pathname === "/api/orders") {
    try {
      const body = JSON.parse(await readBody(req));
      const error = validateOrder(body);
      if (error) {
        sendJson(res, 400, { error });
        return;
      }
      const order = createOrder(body);
      const orders = readOrders();
      orders.push(order);
      writeOrders(orders);
      sendJson(res, 201, order);
    } catch {
      sendJson(res, 400, { error: "注文内容を読み取れませんでした。" });
    }
    return;
  }

  if (req.method === "PATCH" && pathname.startsWith("/api/orders/")) {
    if (!hasRole(req, "admin")) {
      denyJson(res);
      return;
    }
    const id = decodeURIComponent(pathname.replace("/api/orders/", ""));
    const body = JSON.parse(await readBody(req));
    const orders = readOrders();
    const order = orders.find((entry) => entry.id === id);
    if (!order) {
      sendJson(res, 404, { error: "注文が見つかりません。" });
      return;
    }
    if (["new", "confirmed", "working", "done", "cancelled"].includes(body.status)) {
      order.status = body.status;
    }
    writeOrders(orders);
    sendJson(res, 200, order);
    return;
  }

  sendJson(res, 404, { error: "APIが見つかりません。" });
}

function serveStatic(req, res, pathname) {
  const safePath = pathname === "/" ? "/index.html" : pathname;
  if (safePath === "/login.html" || safePath === "/admin-login.html" || safePath === "/styles.css") {
    serveFile(res, safePath);
    return;
  }
  if (safePath === "/admin.html" || safePath === "/admin.js") {
    if (!hasRole(req, "admin")) {
      redirect(res, "/admin-login.html");
      return;
    }
  }
  serveFile(res, safePath);
}

function serveFile(res, safePath) {
  const filePath = path.normalize(path.join(PUBLIC_DIR, safePath));
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream" });
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (req.method === "GET" && url.pathname === "/healthz") {
    sendJson(res, 200, { ok: true });
    return;
  }
  if (url.pathname.startsWith("/api/")) {
    await handleApi(req, res, url.pathname);
    return;
  }
  serveStatic(req, res, url.pathname);
});

ensureStore();
server.listen(PORT, () => {
  console.log(`UTB grip order system: http://localhost:${PORT}`);
  console.log(`Staff admin: http://localhost:${PORT}/admin.html`);
});
