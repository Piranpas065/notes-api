import { env } from "./config/env.js";
import express from 'express';
import notesRouter from './routes/notes.js';
import cors from 'cors';
import { logger } from "./middleware/logger.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { NotFoundError } from "./errors/AppError.js";
import swaggerUi from "swagger-ui-express";
import { openapiSpec } from "./docs/openapi.js";
import authRouter from './routes/auth.js';
import adminRouter from './routes/admin.js';
import cookieParser from "cookie-parser";
import helmet from "helmet";
import { apiLimiter} from "./middleware/rateLimit.js";

const app = express();
 
const PORT = env.PORT;

app.use(helmet());

app.use(logger);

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

app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

app.use("/api/v1/docs", swaggerUi.serve, swaggerUi.setup(openapiSpec));


app.use((req, res) => {
  throw new NotFoundError("Route not found");
});

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});


