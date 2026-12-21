import type { Note } from "../types.js";

type SeedRow = [title: string, content: string, tags: string[]];

const rows: SeedRow[] = [
  ["React hooks summary", "useState, useEffect and useMemo with small examples", ["react", "study"]],
  ["Sprint planning", "Pick tasks for the next two weeks", ["work", "meeting"]],
  ["Grocery list", "Rice, dal, milk, eggs and tomatoes", ["personal"]],
  ["Express middleware order", "Logger first, error handler last", ["node", "study"]],
  ["Client call notes", "Client wants a dark mode on the dashboard", ["work", "meeting"]],
  ["Portfolio ideas", "Show three projects with live demo links", ["ideas", "react"]],
  ["Zod cheatsheet", "safeParse, partial and coerce", ["node", "study"]],
  ["Birthday gift", "Buy a book before Friday", ["personal"]],
  ["Bug in login form", "Submit button stays disabled after an error", ["work", "react"]],
  ["Weekend trip", "Check bus timings and book a room", ["personal", "travel"]],
  ["REST naming rules", "Plural nouns in the URL, action in the method", ["node", "study"]],
  ["Team retrospective", "Shorter standups and clearer tickets", ["work", "meeting"]],
  ["React Router setup", "Nested routes and a not found page", ["react", "study"]],
  ["Electricity bill", "Pay before the 15th", ["personal", "finance"]],
  ["API versioning", "Keep v1 stable and add changes in v2", ["node", "work"]],
  ["App idea: habit tracker", "Daily streaks with a simple calendar", ["ideas"]],
  ["Code review checklist", "Naming, error handling, tests and security", ["work"]],
  ["Morning workout", "Twenty minutes of stretching and a short run", ["personal", "health"]],
  ["TypeScript generics", "Reusable functions with type parameters", ["study"]],
  ["Release plan", "Freeze on Wednesday and deploy on Thursday", ["work"]],
  ["React performance", "Memoize only after measuring", ["react", "work"]],
  ["Dentist appointment", "Tuesday at 10 in the morning", ["personal", "health"]],
  ["Node event loop", "Timers, microtasks and I/O callbacks", ["node", "study"]],
  ["Blog post draft", "How I learned central error handling", ["ideas", "node"]],
  ["Invoice follow up", "Send a reminder for the November invoice", ["work", "finance"]],
  ["Recipe: sambar", "Toor dal, tamarind, vegetables and sambar powder", ["personal", "cooking"]],
  ["Git commands", "Branch, rebase, stash and cherry-pick", ["study"]],
  ["Onboarding document", "Setup steps for new developers", ["work"]],
  ["React form handling", "Controlled inputs and validation messages", ["react", "study"]],
  ["Savings goal", "Put aside a fixed amount every month", ["personal", "finance"]],
  ["SQL joins", "Inner, left and full joins with examples", ["study", "database"]],
  ["Dashboard redesign", "Move filters to the top of the page", ["work", "ideas"]],
  ["Book list", "Clean Code and The Pragmatic Programmer", ["personal", "study"]],
  ["Database index notes", "Indexes speed up reads and slow down writes", ["study", "database"]],
  ["Standup update", "Finished validation, starting pagination", ["work", "meeting"]],
  ["React testing", "Test what the user sees, not internals", ["react", "study"]],
  ["Phone recharge", "Renew the monthly plan", ["personal"]],
  ["Environment variables", "Never commit the .env file", ["node", "study"]],
  ["Interview questions", "PUT vs PATCH, idempotency and status codes", ["study", "work"]],
  ["Garden plan", "Plant chillies and curry leaves", ["personal"]],
  ["Server monitoring", "Alert when the error rate goes up", ["work", "node"]],
  ["App idea: expense splitter", "Split bills between friends", ["ideas", "finance"]],
  ["CORS notes", "The browser blocks it, not the server", ["node", "study"]],
  ["Train tickets", "Book the return ticket early", ["personal", "travel"]],
  ["Customer feedback", "Search is slow on large accounts", ["work"]],
  ["React context", "Good for theme and user, not for everything", ["react"]],
  ["Medicine reminder", "Take vitamins after breakfast", ["personal", "health"]],
  ["Pagination notes", "Offset for tables, cursor for infinite scroll", ["node", "database"]],
  ["Quarterly goals", "Ship the notes app and write more tests", ["work", "ideas"]],
  ["Movie list", "Watch one classic every weekend", ["personal"]],
];

const DAY_MS = 24 * 60 * 60 * 1000;
const START = Date.UTC(2026, 9, 1, 9);

export const seedNotes: Note[] = rows.map(([title, content, tags], index) => {
  // Dates are unique but not in id order, so sorting by createdAt is visible.
  const dayOffset = (index * 17) % rows.length;
  const createdAt = new Date(START + dayOffset * DAY_MS).toISOString();

  return {
    id: String(index + 1),
    title,
    content,
    tags,
    createdAt,
    updatedAt: createdAt,
  };
});
