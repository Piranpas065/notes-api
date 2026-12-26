import "dotenv/config";
import express from 'express';
import notesRouter from './routes/notes.js';
import cors from 'cors';
import { logger } from "./middleware/logger.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { NotFoundError } from "./errors/AppError.js";
import swaggerUi from "swagger-ui-express";
import { openapiSpec } from "./docs/openapi.js";

const app = express();
 
const PORT = process.env.PORT ?? 3000;

app.use(logger);

app.use(cors());

app.use(express.json()); 

app.use("/api/v1/notes", notesRouter);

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


