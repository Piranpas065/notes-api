import express from 'express';


const app = express();
const PORT = 3000;

type Note = {
  id: string;
  title: string;
  content: string;
};

const notes: Note[] = [ 
    {
        id: "1",
        title: "Note 1",
        content: "This is the content of Note 1",
    },
    {
        id: "2",
        title: "Note 2",
        content: "This is the content of Note 2",
    },
    {
        id: "3",
        title: "Note 3",
        content: "This is the content of Note 3",
    }
];




app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

app.get("/notes", (req, res) => {
    res.status(200).json(notes);
});

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});


