import { Router } from "express";

const router = Router();

type Note = {
  id: string;
  title: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  content: string;
};

const notes: Note[] = [
  {
    id: "1",
    title: "Note 1",
    tags: ["tag1", "tag2"],
    createdAt: "2023-01-01",
    updatedAt: "2023-01-01",
    content: "This is the content of Note 1",
  },
  {
    id: "2",
    title: "Note 2",
    tags: ["tag3", "tag4"],
    createdAt: "2023-01-02",
    updatedAt: "2023-01-02",
    content: "This is the content of Note 2",
  },
  {
    id: "3",
    title: "Note 3",
    tags: ["tag5", "tag6"],
    createdAt: "2023-01-03",
    updatedAt: "2023-01-03",
    content: "This is the content of Note 3",
  },
];

router.get("/", (req, res) => {
  console.log("query:", req.query);
  const { search, tag } = req.query;
  let result = notes;

  if (typeof search === "string") {
    result = result.filter(
      (n) =>
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.content.toLowerCase().includes(search.toLowerCase()),
    );
  }

  console.log("tag filter running:", tag);
  if (typeof tag === "string") {
    result = result.filter((n) => n.tags.includes(tag));
  }

  res.status(200).json(result);
});

router.get("/:id", (req, res) => {
  const note = notes.find((n) => n.id === req.params.id);
  if (!note) {
    return res.status(404).json({ error: "Note is not found" });
  }
  res.status(200).json(note);
});

router.post("/", (req, res) => {
  const { title, tags, content } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  if (!content) {
    return res.status(400).json({ error: "Content is required" });
  }

  if (!tags || !Array.isArray(tags)) {
    return res.status(400).json({ error: "Tags must be an array" });
  }

  const now = new Date().toISOString();
  const newNote: Note = {
    id: crypto.randomUUID(),
    title,
    tags,
    createdAt: now,
    updatedAt: now,
    content,
  };

  notes.push(newNote);
  res.status(201).json(newNote);
});

router.put("/:id", (req, res) => {
  const note = notes.find((n) => n.id === req.params.id);

  const now = new Date().toISOString();

  if (!note) {
    return res.status(404).json({ error: "Note is not found" });
  }

  const { title, tags, content } = req.body;
  note.title = title ?? note.title;
  note.tags = tags ?? note.tags;
  note.content = content ?? note.content;
  note.updatedAt = now;

  res.status(200).json(note);
});

router.delete("/:id", (req, res) => {
  const noteIndex = notes.findIndex((n) => n.id === req.params.id);

  if (noteIndex === -1) {
    return res.status(404).json({ error: "Note is not found" });
  }

  notes.splice(noteIndex, 1);
  res.status(204).send();
});

export default router;
