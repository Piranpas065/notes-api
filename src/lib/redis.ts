import { Redis } from "ioredis";
import { env } from "../config/env.js";
import { logger } from "./logger.js";

// Redis is optional: without REDIS_URL the API works, just without a cache
export const redis = env.REDIS_URL
  ? new Redis(env.REDIS_URL, {
      maxRetriesPerRequest: 1,
      // While Redis is down, fail at once instead of making the user wait for a reconnect
      enableOfflineQueue: false,
      // If Redis is connected but not answering, give up after 500 ms
      commandTimeout: 500,
    })
  : null;

redis?.on("error", (err) => {
  logger.warn({ err }, "Redis connection error");
});
