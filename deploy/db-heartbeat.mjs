#!/usr/bin/env node
/**
 * Hourly database heartbeat (cron). OCI stops Always Free MySQL systems after
 * ~7 days without activity, so this does a small real write each run, and
 * emails ENQUIRY_NOTIFY_TO when the database goes down or comes back.
 * Run from the app folder: `node deploy/db-heartbeat.mjs` (reads .env).
 * Prints one log line; exit code 1 when the database is unreachable.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import "dotenv/config";
import mysql from "mysql2/promise";
import nodemailer from "nodemailer";

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const stateFile = path.join(appDir, ".db-heartbeat-state");
const now = new Date().toISOString();

async function beat() {
  const ssl = process.env.DB_SSL_CA
    ? { ca: fs.readFileSync(process.env.DB_SSL_CA) }
    : process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : undefined;
  const c = await mysql.createConnection({ uri: process.env.DATABASE_URL, ssl, connectTimeout: 15000 });
  try {
    await c.query("CREATE TABLE IF NOT EXISTS ops_heartbeat (id TINYINT PRIMARY KEY, beat_at DATETIME NOT NULL, beats INT NOT NULL DEFAULT 1)");
    await c.query("INSERT INTO ops_heartbeat (id, beat_at) VALUES (1, UTC_TIMESTAMP()) ON DUPLICATE KEY UPDATE beat_at = UTC_TIMESTAMP(), beats = beats + 1");
  } finally {
    await c.end();
  }
}

async function alert(subject, text) {
  const { SMTP_HOST, SMTP_PORT = "587", SMTP_USER, SMTP_PASS, SMTP_FROM, ENQUIRY_NOTIFY_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !ENQUIRY_NOTIFY_TO) return;
  const port = Number(SMTP_PORT);
  const t = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
  await t.sendMail({ from: SMTP_FROM || SMTP_USER, to: ENQUIRY_NOTIFY_TO, subject, text });
}

const was = fs.existsSync(stateFile) ? fs.readFileSync(stateFile, "utf8").trim() : "up";
let ok = true, err = "";
try { await beat(); } catch (e) { ok = false; err = e.message; }
const is = ok ? "up" : "down";
console.log(`${now} db=${is}${err ? " error=" + err : ""}`);

// Alert only on a change, so a long outage sends one email, not one an hour.
if (is !== was) {
  fs.writeFileSync(stateFile, is);
  const site = "aptivatechnologies.com";
  await alert(
    ok ? `[${site}] Database is back up` : `[${site}] Database is DOWN`,
    ok
      ? `The website database answered again at ${now}.`
      : `The website database stopped answering at ${now}.\nError: ${err}\n\nThe contact form and admin login will fail until it is back.\nCheck OCI Console > MySQL > app-db and press Start if it shows Inactive.`,
  ).catch((e) => console.log(`${now} alert-failed=${e.message}`));
}
process.exit(ok ? 0 : 1);
