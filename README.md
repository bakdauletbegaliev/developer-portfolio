# Developer Portfolio

A personal portfolio for **Bakdaulet Begaliev** with two application case studies. Built with the Next.js App Router, React, and TypeScript.

![Portfolio cover](public/images/portfolio-cover.jpg)

## Open the portfolio

Extract the full archive and open **demo.html**. The home page, case studies, artwork, and fonts work offline. Keep the `preview/` and `public/` folders beside the file.

## Run the source

Use Node.js 22.14 or newer and npm. Run these commands in the directory containing `package.json`.

```sh
npm ci
npm run dev
```

Open the local address printed by Next.js, usually `http://localhost:3000`.

## Explore

- The home page introduces the developer and links to both case studies.
- AI Translate Studio covers translation modes, provider validation, and browser history.
- BugFlow covers the issue lifecycle, Firebase Authentication, and user-owned records.
- The GitHub link opens [@bakdauletbegaliev](https://github.com/bakdauletbegaliev).

## Personalize

Edit `content/profile.ts` for the name, role, introduction, and GitHub handle. Edit `content/projects.ts` for case-study copy and technology lists. After a project is published, add its actual `sourceUrl` or `demoUrl` to display the corresponding link. The images live in `public/images/`.

## Build

```sh
npm run build
npm run typecheck
npm run build:demo
```

The production website is exported to `out/`. Serve that directory at the root of a static host. `build:demo` rebuilds the double-click edition from the current export and keeps its links relative. Font license notices for the offline edition are in `preview/font-licenses.txt`.
