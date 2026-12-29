import { pino, type DestinationStream } from "pino";
import { env } from "../config/env.js";

// Secrets that must never be written to the logs
const redact = [
  "password",
  "*.password",
  "req.headers.authorization",
  "req.headers.cookie",
  'res.headers["set-cookie"]',
];

// Tests pass their own destination to read what was logged
export function createLogger(level: string, destination?: DestinationStream) {
  const options = { level, redact };
  return destination ? pino(options, destination) : pino(options);
}

export const logger = createLogger(env.LOG_LEVEL);
