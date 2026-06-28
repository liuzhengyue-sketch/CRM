const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const dataFile = path.join(root, "data", "db.json");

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

loadEnvFile(path.join(root, ".env"));

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}

if (supabaseKey.startsWith("sb_publishable_")) {
  console.error("The provided key is a publishable key. Please use the Supabase service_role key or a server-side secret key.");
  process.exit(1);
}

if (!fs.existsSync(dataFile)) {
  console.error(`Local data file not found: ${dataFile}`);
  process.exit(1);
}

const db = JSON.parse(fs.readFileSync(dataFile, "utf8"));
const collections = ["leads", "customers", "opportunities", "projects", "tasks", "staff"];
const rows = [];

for (const collection of collections) {
  for (const record of db[collection] || []) {
    if (!record.id) continue;
    rows.push({
      id: record.id,
      collection,
      data: record,
      updated_at: record.updatedAt || new Date().toISOString()
    });
  }
}

async function request(pathname, options = {}) {
  const base = supabaseUrl.replace(/\/$/, "");
  const response = await fetch(`${base}/rest/v1/${pathname}`, {
    ...options,
    headers: {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Supabase ${response.status}: ${text}`);
  }
}

async function main() {
  if (!rows.length) {
    console.log("No local CRM records to upload.");
    return;
  }

  const batchSize = 200;
  for (let index = 0; index < rows.length; index += batchSize) {
    const batch = rows.slice(index, index + batchSize);
    await request("crm_records?on_conflict=id", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify(batch)
    });
    console.log(`Uploaded ${Math.min(index + batch.length, rows.length)} / ${rows.length}`);
  }

  console.log("Supabase seed completed.");
}

main().catch(error => {
  console.error(error.message);
  if (error.message.includes("crm_records") || error.message.includes("relation")) {
    console.error("");
    console.error("If the crm_records table does not exist yet, open Supabase SQL Editor and run supabase-schema.sql first.");
  }
  process.exit(1);
});
