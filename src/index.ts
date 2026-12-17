import "dotenv/config";
import express from 'express';
import notesRouter from './routes/notes.js';
import cors from 'cors';
import { logger } from "./middleware/logger.js";



const app = express();
 
const PORT = process.env.PORT ?? 3000;

app.use(express.json()); 

app.use(cors());

app.use(logger);

app.use("/api/v1/notes", notesRouter);

app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

app.use((req,res) => {
  res.status(404).json({
      error: "Route not found"
  });
});

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});
