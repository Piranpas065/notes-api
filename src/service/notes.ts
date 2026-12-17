import type { Note } from "../types.js";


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

export function findAllNotes(search?: string, tag?: string): Note[] {
  let result = notes;

  if (typeof search === "string") {
    result = result.filter(
      (n) =>
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.content.toLowerCase().includes(search.toLowerCase()),
    );
  }


  if (typeof tag === "string") {
    result = result.filter((n) => n.tags.includes(tag));
  }

  return result;
}


export function findNoteById(id: string): Note | undefined {
  return notes.find((n) => n.id === id);
  
}

export function createNote(data :{
  title: string;
  tags: string[];
  content: string;
}): Note {
  const now = new Date().toISOString();
  const newNote: Note ={
    id: crypto.randomUUID(),
    title: data.title,
    tags: data.tags,
    createdAt: now,
    updatedAt: now,
    content: data.content,
  }
  notes.push(newNote);
  return newNote;
} 



export function updateNote(id: string, data: { 
  title: string;
  tags: string[];
  content: string;
}): Note | undefined {
  const index = notes.findIndex((n) => n.id === id);
  const existing = notes[index];
  if (!existing) return undefined;     
  const now = new Date().toISOString();
  const updatedNote: Note = {
    ...existing,
    title: data.title,
    tags: data.tags ,
    content: data.content,
    updatedAt: now,
  };

  notes[index] = updatedNote;
  return updatedNote;
}

export function patchNote(id: string, data: {
  title?: string;
  tags?: string[];
  content?: string;
}): Note | undefined {
  const index = notes.findIndex((n) => n.id === id);
  const existing = notes[index];
  if (!existing) return undefined;
  const now = new Date().toISOString();
  const patchedNote: Note = {
    ...existing,
    title: data.title ?? existing.title,
    tags: data.tags ?? existing.tags,
    content: data.content ?? existing.content,
    updatedAt: now,
  };

  notes[index] = patchedNote;
  return patchedNote;
}

export function deleteNote(id: string): boolean {
  const index = notes.findIndex((n) => n.id === id);

  if (index !== -1) {
    notes.splice(index, 1);
    return true;
  }

  return false;
}
