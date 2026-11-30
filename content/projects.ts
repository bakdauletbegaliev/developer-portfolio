export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  technologies: string[];
  image: string;
  alt: string;
  theme: "indigo" | "green";
  problem: string;
  approach: string;
  decisions: { title: string; text: string }[];
  walkthrough: string[];
  sourceUrl?: string;
  demoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "ai-translate-studio",
    name: "AI Translate Studio",
    kind: "Language tools",
    theme: "indigo",
    summary:
      "A translation desk for product updates, code reviews, and team handoffs. Switch language and tone, then revisit previous drafts.",
    technologies: ["Next.js", "TypeScript", "LibreTranslate"],
    image: "/developer-portfolio/images/translate-desk.webp",
    alt: "AI Translate Studio translating an English product update into Spanish.",
    problem:
      "The same product update can sound right in a release note and too stiff in a team chat. Comparing translations should take a few clicks.",
    approach:
      "The desk keeps the source and result side by side. Five languages and three tones share the same request format across built-in examples and supported translation providers.",
    decisions: [
      {
        title: "Keep the provider behind the server",
        text: "A Next.js route handler validates the language pair, tone, and text length before sending a translation request.",
      },
      {
        title: "Make the first run reproducible",
        text: "Three multilingual passages include neutral, formal, and casual wording. Example mode works immediately after installation.",
      },
      {
        title: "Make revisions easy to recover",
        text: "The browser keeps the latest 20 successful translations. Restoring an entry brings back both texts, the language pair, and its tone.",
      },
    ],
    walkthrough: [
      "Choose the Product update example and translate it into Spanish.",
      "Select Formal and translate again to compare the wording.",
      "Open History and restore an earlier version.",
    ],
    sourceUrl: "https://github.com/bakdauletbegaliev/ai-translate-studio",
    demoUrl: "https://ai-translate-studio-vs9f.vercel.app/",
  },
  {
    slug: "bugflow",
    name: "BugFlow",
    kind: "Developer tools",
    theme: "green",
    summary:
      "A personal issue tracker with a four-stage board, searchable tickets, and private workspaces synced through Firebase.",
    technologies: ["React", "TypeScript", "Firebase"],
    image: "/developer-portfolio/images/bugflow-board.webp",
    alt: "BugFlow showing issues grouped into Inbox, In progress, In review, and Done.",
    problem:
      "A small project needs a clear record of what broke, which issues deserve attention, and what has already been fixed.",
    approach:
      "Each issue has a title, description, area, priority, and status. Board and list views share the same data and filters, so switching views keeps the context.",
    decisions: [
      {
        title: "Start with a working board",
        text: "A sample board persists in browser storage. It supports the same create, edit, move, and delete actions as a signed-in cloud workspace.",
      },
      {
        title: "Scope records to their owner",
        text: "Firebase Authentication identifies the user. Firestore rules restrict the tickets collection to that account and validate the fields on every write.",
      },
      {
        title: "Update only what changed",
        text: "Edits send a field-level patch. A Firestore snapshot listener delivers changes from other sessions to the board.",
      },
    ],
    walkthrough: [
      "Create an issue in Inbox and give it a high priority.",
      "Move it to In progress by dragging it or changing its status in the editor.",
      "Switch to the list and find the issue by title or reference.",
    ],
    sourceUrl: "https://github.com/bakdauletbegaliev/bugflow",
    demoUrl: "https://bugflow-pi-nine.vercel.app",
  },
];
