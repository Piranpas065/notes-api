import express from 'express';
import notesRouter from './routes/notes.js';


const app = express();
const PORT = 3000;

app.use(express.json());    

app.use("/notes", notesRouter);

app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});



app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});


