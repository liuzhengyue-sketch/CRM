const http = require("http");
const fs = require("fs");
const path = require("path");
const { randomUUID } = require("crypto");

const PORT = Number(process.env.PORT || 3000);
const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, "public");
const DATA_DIR = path.join(ROOT, "data");
const DATA_FILE = path.join(DATA_DIR, "db.json");
const collections = new Set(["leads", "customers", "opportunities", "projects", "tasks", "staff"]);

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;

  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const index = trimmed.indexOf("=");
    if (index <= 0) continue;

    const key = trimmed.slice(0, index).trim();
    let value = trimmed.slice(index + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }

    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvFile(path.join(ROOT, ".env"));

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY;
const SUPABASE_KEY_IS_PUBLISHABLE = typeof SUPABASE_KEY === "string" && SUPABASE_KEY.startsWith("sb_publishable_");
const USE_SUPABASE = Boolean(SUPABASE_URL && SUPABASE_KEY && !SUPABASE_KEY_IS_PUBLISHABLE);
let lastSupabaseError = "";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

function emptyDb() {
  return { leads: [], customers: [], opportunities: [], projects: [], tasks: [], staff: [] };
}

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, JSON.stringify(emptyDb(), null, 2), "utf8");
}

function readDb() {
  ensureDataFile();
  return { ...emptyDb(), ...JSON.parse(fs.readFileSync(DATA_FILE, "utf8")) };
}

function writeDb(db) {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2), "utf8");
}

function localListRecords(collection) {
  const db = readDb();
  return [...(db[collection] || [])].sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
}

function localGetRecord(collection, id) {
  const db = readDb();
  return (db[collection] || []).find(item => item.id === id) || null;
}

function localSaveRecord(collection, record) {
  const db = readDb();
  const items = db[collection] || [];
  const index = items.findIndex(item => item.id === record.id);
  if (index >= 0) items[index] = record;
  else items.push(record);
  db[collection] = items;
  writeDb(db);
  return record;
}

function localDeleteRecord(collection, id) {
  const db = readDb();
  const items = db[collection] || [];
  const index = items.findIndex(item => item.id === id);
  if (index < 0) return null;
  const [deleted] = items.splice(index, 1);
  db[collection] = items;
  writeDb(db);
  return deleted;
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body)
  });
  res.end(body);
}

function sendError(res, status, message) {
  sendJson(res, status, { error: message });
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 1_000_000) {
        req.destroy();
        reject(new Error("Request body is too large"));
      }
    });
    req.on("end", () => {
      if (!body.trim()) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
  });
}

function timestamp() {
  return new Date().toISOString();
}

function cleanText(value) {
  return typeof value === "string" ? value.trim() : value;
}

function normalizeRecord(collection, input) {
  const base = {};
  for (const [key, value] of Object.entries(input || {})) {
    if (!["id", "createdAt", "updatedAt"].includes(key)) base[key] = cleanText(value);
  }

  if (collection === "leads") {
    return {
      company: "",
      contactName: "",
      phone: "",
      email: "",
      source: "官网咨询",
      salesOwnerId: "",
      presalesOwnerId: "",
      projectManagerId: "",
      owner: "销售一组",
      value: 0,
      status: "新线索",
      notes: "",
      ...base
    };
  }

  if (collection === "customers") {
    return {
      name: "",
      company: "",
      industry: "",
      phone: "",
      email: "",
      salesOwnerId: "",
      presalesOwnerId: "",
      projectManagerId: "",
      owner: "客户成功",
      status: "活跃",
      notes: "",
      ...base
    };
  }

  if (collection === "opportunities") {
    return {
      name: "",
      customerId: "",
      opportunityType: "售前",
      priority: "中",
      salesOwnerId: "",
      presalesOwnerId: "",
      projectManagerId: "",
      people: "",
      stage: "需求阶段",
      weeklyProgress: "",
      risk: "",
      amount: 0,
      probability: 30,
      expectedCloseDate: "",
      owner: "销售负责人",
      notes: "",
      ...base
    };
  }

  if (collection === "tasks") {
    return {
      subject: "",
      relatedType: "商机",
      relatedName: "",
      owner: "销售负责人",
      priority: "中",
      status: "未开始",
      dueDate: "",
      notes: "",
      ...base
    };
  }

  if (collection === "staff") {
    return {
      name: "",
      role: "销售",
      team: "",
      phone: "",
      email: "",
      status: "在职",
      notes: "",
      ...base
    };
  }

  return {
    name: "",
    customerId: "",
    opportunityId: "",
    projectType: "交付",
    priority: "中",
    salesOwnerId: "",
    presalesOwnerId: "",
    projectManagerId: "",
    people: "",
    stage: "开发测试阶段",
    weeklyProgress: "",
    risk: "",
    progress: 0,
    owner: "项目负责人",
    dueDate: "",
    budget: 0,
    notes: "",
    ...base
  };
}

function supabaseHeaders(extra = {}) {
  return {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    "Content-Type": "application/json",
    ...extra
  };
}

async function supabaseRequest(pathname, options = {}) {
  const base = SUPABASE_URL.replace(/\/$/, "");
  let response;
  try {
    response = await fetch(`${base}/rest/v1/${pathname}`, {
      ...options,
      headers: supabaseHeaders(options.headers || {})
    });
  } catch (error) {
    const cause = error.cause ? ` (${error.cause.code || error.cause.message || error.cause})` : "";
    lastSupabaseError = `${error.message}${cause}`;
    console.error(`Supabase request failed: ${lastSupabaseError}`);
    throw error;
  }
  if (!response.ok) {
    const text = await response.text();
    lastSupabaseError = `Supabase ${response.status}: ${text || response.statusText}`;
    console.error(`Supabase request failed: ${lastSupabaseError}`);
    throw new Error(`Supabase ${response.status}: ${text || response.statusText}`);
  }
  lastSupabaseError = "";
  if (response.status === 204) return null;
  return response.json();
}

async function listRecordsData(collection) {
  if (!USE_SUPABASE) return localListRecords(collection);

  try {
    const rows = await supabaseRequest(`crm_records?collection=eq.${encodeURIComponent(collection)}&select=data&order=updated_at.desc`);
    return rows.map(row => row.data);
  } catch {
    return localListRecords(collection);
  }
}

async function getRecordData(collection, id) {
  if (!USE_SUPABASE) return localGetRecord(collection, id);

  try {
    const rows = await supabaseRequest(`crm_records?id=eq.${encodeURIComponent(id)}&collection=eq.${encodeURIComponent(collection)}&select=data&limit=1`);
    return rows[0]?.data || null;
  } catch {
    return localGetRecord(collection, id);
  }
}

async function saveRecordData(collection, record) {
  if (!USE_SUPABASE) return localSaveRecord(collection, record);

  try {
    await supabaseRequest("crm_records?on_conflict=id", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({
        id: record.id,
        collection,
        data: record,
        updated_at: record.updatedAt || timestamp()
      })
    });
    return record;
  } catch {
    return localSaveRecord(collection, record);
  }
}

async function deleteRecordData(collection, id) {
  if (!USE_SUPABASE) return localDeleteRecord(collection, id);

  const existing = await getRecordData(collection, id);
  if (!existing) return null;
  try {
    await supabaseRequest(`crm_records?id=eq.${encodeURIComponent(id)}&collection=eq.${encodeURIComponent(collection)}`, {
      method: "DELETE",
      headers: { Prefer: "return=minimal" }
    });
  } catch {
    localDeleteRecord(collection, id);
  }
  return existing;
}

async function listRecords(res, collection) {
  sendJson(res, 200, await listRecordsData(collection));
}

async function createRecord(req, res, collection) {
  const now = timestamp();
  const record = {
    id: randomUUID(),
    ...normalizeRecord(collection, await readBody(req)),
    createdAt: now,
    updatedAt: now
  };
  await saveRecordData(collection, record);
  sendJson(res, 201, record);
}

async function updateRecord(req, res, collection, id) {
  const item = await getRecordData(collection, id);
  if (!item) return sendError(res, 404, "Record not found");

  const updated = {
    ...item,
    ...normalizeRecord(collection, { ...item, ...(await readBody(req)) }),
    id: item.id,
    createdAt: item.createdAt,
    updatedAt: timestamp()
  };
  await saveRecordData(collection, updated);
  sendJson(res, 200, updated);
}

async function deleteRecord(res, collection, id) {
  const deleted = await deleteRecordData(collection, id);
  if (!deleted) return sendError(res, 404, "Record not found");
  sendJson(res, 200, deleted);
}

async function convertLead(res, id) {
  const lead = await getRecordData("leads", id);
  if (!lead) return sendError(res, 404, "Lead not found");

  if (lead.customerId) {
    return sendJson(res, 200, {
      lead,
      customer: await getRecordData("customers", lead.customerId)
    });
  }

  const now = timestamp();
  const customer = {
    id: randomUUID(),
    ...normalizeRecord("customers", {
      name: lead.contactName || lead.company,
      company: lead.company,
      phone: lead.phone,
      email: lead.email,
      salesOwnerId: lead.salesOwnerId,
      presalesOwnerId: lead.presalesOwnerId,
      projectManagerId: lead.projectManagerId,
      owner: lead.owner || "客户成功",
      status: "活跃",
      notes: lead.notes ? `由线索转入：${lead.notes}` : "由线索转入"
    }),
    createdAt: now,
    updatedAt: now
  };

  const updatedLead = { ...lead, status: "已转客户", customerId: customer.id, updatedAt: now };
  await saveRecordData("customers", customer);
  await saveRecordData("leads", updatedLead);
  sendJson(res, 201, { lead: updatedLead, customer });
}

function serveStatic(req, res, pathname) {
  const target = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.normalize(path.join(PUBLIC_DIR, target));
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  const finalPath = fs.existsSync(filePath) && fs.statSync(filePath).isFile() ? filePath : path.join(PUBLIC_DIR, "index.html");
  const ext = path.extname(finalPath);
  res.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
  fs.createReadStream(finalPath).pipe(res);
}

async function handleApi(req, res, parts) {
  if (parts[1] === "health") {
    return sendJson(res, 200, {
      ok: true,
      storage: USE_SUPABASE ? "supabase" : "local-json",
      fallback: USE_SUPABASE ? "local-json" : null,
      lastSupabaseError: lastSupabaseError || null
    });
  }

  const collection = parts[1];
  const id = parts[2];
  const action = parts[3];
  if (!collections.has(collection)) return sendError(res, 404, "Unknown module");

  if (req.method === "GET" && !id) return listRecords(res, collection);
  if (req.method === "POST" && !id) return createRecord(req, res, collection);
  if (req.method === "PUT" && id) return updateRecord(req, res, collection, id);
  if (req.method === "DELETE" && id) return deleteRecord(res, collection, id);
  if (req.method === "POST" && collection === "leads" && id && action === "convert") return convertLead(res, id);

  sendError(res, 405, "Unsupported action");
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const parts = url.pathname.split("/").filter(Boolean);

  if (parts[0] === "api") {
    handleApi(req, res, parts).catch(error => sendError(res, 400, error.message));
    return;
  }

  serveStatic(req, res, url.pathname);
});

if (!USE_SUPABASE) ensureDataFile();
server.listen(PORT, () => {
  console.log(`Local CRM is running at http://localhost:${PORT}`);
  console.log(`Storage: ${USE_SUPABASE ? "Supabase" : "local data/db.json"}`);
  if (SUPABASE_KEY_IS_PUBLISHABLE) {
    console.log("Supabase key ignored: publishable keys cannot be used as the backend service role key.");
  }
});
