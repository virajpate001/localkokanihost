// src/lib/db.js
// MySQL connection pool. Server-side only.
import "server-only";
import mysql from "mysql2/promise";

let pool;

// Errors that mean "the connection died", so a read can safely be retried.
const CONNECTION_DROPPED = new Set([
  "PROTOCOL_CONNECTION_LOST",
  "ECONNRESET",
  "ETIMEDOUT",
  "EPIPE",
  "PROTOCOL_ENQUEUE_AFTER_FATAL_ERROR",
]);

// Errors raised BEFORE the statement runs (the server refused the connection),
// so even a write is safe to retry.
const CONNECTION_REFUSED = new Set([
  "ER_CON_COUNT_ERROR",
  "ER_USER_LIMIT_REACHED",
  "ER_TOO_MANY_USER_CONNECTIONS",
]);

export function getPool() {
  if (!pool) {
    // Shared hosting allows only a few connections per user, and the build runs
    // several workers at once. Keep each pool small. Override with DB_CONNECTION_LIMIT.
    const limit = Math.max(1, Number(process.env.DB_CONNECTION_LIMIT || 4));

    pool = mysql.createPool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: limit,
      maxIdle: limit,
      idleTimeout: 20000, // close idle connections before the server does
      queueLimit: 0,
      enableKeepAlive: true,
      keepAliveInitialDelay: 10000,
      connectTimeout: 20000,
      dateStrings: false,
    });
  }
  return pool;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Convenience wrapper with a few retries for dropped connections.
export async function query(sql, params = []) {
  const maxAttempts = 4;
  const isRead = /^\s*select\b/i.test(sql);

  for (let attempt = 1; ; attempt++) {
    try {
      const [rows] = await getPool().execute(sql, params);
      return rows;
    } catch (error) {
      const code = error?.code;
      const retryable =
        CONNECTION_REFUSED.has(code) || (isRead && CONNECTION_DROPPED.has(code));

      if (!retryable || attempt >= maxAttempts) throw error;

      console.warn(`DB ${code}, retrying (${attempt}/${maxAttempts - 1})`);
      await sleep(250 * attempt);
    }
  }
}