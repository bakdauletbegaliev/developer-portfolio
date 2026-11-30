# Developer Portfolio

The portfolio of **Bakdaulet Begaliev**, featuring two web application case studies. Built with Next.js, React, and TypeScript.

**Live portfolio:** https://bakdauletbegaliev.github.io/developer-portfolio/  
**GitHub profile:** https://github.com/bakdauletbegaliev

![Portfolio cover](public/images/portfolio-cover.jpg)

## Featured projects

| Project | Live demo | Source code |
| --- | --- | --- |
| AI Translate Studio | [Open demo](https://ai-translate-studio-vs9f.vercel.app/) | [View repository](https://github.com/bakdauletbegaliev/ai-translate-studio) |
| BugFlow | [Open demo](https://bugflow-pi-nine.vercel.app/) | [View repository](https://github.com/bakdauletbegaliev/bugflow) |

The portfolio includes a case study for each project, describing its features and implementation decisions.

## Run locally

Use Node.js 22.14 or newer. In the directory containing `package.json`, run:

```bash
npm ci
npm run dev
```

Open the address printed by Next.js, usually http://localhost:3000.

On Windows PowerShell, use `npm.cmd` if PowerShell blocks `npm.ps1`:

```powershell
npm.cmd ci
npm.cmd run dev
```

## Project structure

| Location | Purpose |
| --- | --- |
| `app/` | Pages and layouts |
| `content/profile.ts` | Name, introduction, and GitHub profile |
| `content/projects.ts` | Case studies and live project links |
| `public/images/` | Portfolio artwork and project previews |

## Build

```bash
npm run build
npm run typecheck
```

The static website is exported to `out/` and deployed to GitHub Pages through GitHub Actions. Pushing a change to `main` triggers a new deployment.

The repository also includes an offline `demo.html` version. To regenerate it, run:

```bash
npm run build:demo
```
