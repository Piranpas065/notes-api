import { env } from "./config/env.js";
import express from 'express';
import notesRouter from './routes/notes.js';
import cors from 'cors';
import { logger } from "./lib/logger.js";
import { prisma } from "./lib/prisma.js";
import { createRequestLogger } from "./middleware/requestLogger.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { NotFoundError } from "./errors/AppError.js";
import swaggerUi from "swagger-ui-express";
import { openapiSpec } from "./docs/openapi.js";
import authRouter from './routes/auth.js';
import adminRouter from './routes/admin.js';
import cookieParser from "cookie-parser";
import helmet from "helmet";
import { apiLimiter} from "./middleware/rateLimit.js";

export const app = express();

// How many proxies are in front of the app, so rate limits see the real user IP
app.set("trust proxy", env.TRUST_PROXY_HOPS);

app.use(helmet());

app.use(createRequestLogger(logger));

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(apiLimiter);

app.use(express.json({ limit: "100kb" }));

app.use(cookieParser());

app.use("/api/v1/notes", notesRouter);

app.use("/api/v1/auth", authRouter);

app.use("/api/v1/admin", adminRouter);

// Checks the database too, because the API cannot work without it
app.get("/health", async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;
        res.status(200).json({ status: "ok", database: "ok" });
    } catch (err) {
        req.log.error({ err }, "Health check failed");
        res.status(503).json({ status: "error", database: "down" });
    }
});

app.use("/api/v1/docs", swaggerUi.serve, swaggerUi.setup(openapiSpec));


app.use((req, res) => {
  throw new NotFoundError("Route not found");
});

app.use(errorHandler);
