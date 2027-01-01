# Ahana's Portfolio

Personal portfolio built with React and Vite.

## Run locally

1. Open this folder (`my-portfolio`) in VS Code.
2. In the terminal, run:

   ```bash
   npm install
   npm run dev
   ```

3. Open the local URL shown in the terminal (usually http://localhost:5173).

## Customize the site

Most portfolio text and project information lives in `src/content.js`:
- name, introduction, and availability
- about and education
- experience
- project descriptions and project links
- skills and contact links

Add the GitHub URL for each existing project in that project's `link` field. The project repositories remain separate. This portfolio links to them; it does not move or copy their source code.

Update the visual styling in `src/App.css` and `src/index.css`.

## Build

```bash
npm run build
```

## GitHub

This folder retains its existing Git repository and `origin` remote. To publish your changes to the same GitHub repository:

```bash
git status
git add .
git commit -m "Update portfolio website"
git push
```

Do not run `git init` or add a new remote. The existing GitHub connection is already configured.


## Design direction

This version combines an editorial visual foundation with interactive project browsing and a personal photography journal.

### Add your photographs
Place your own images in `public/photos/` using the filenames in `public/photos/README.txt`. The gallery includes a click-to-enlarge lightbox.

### Run locally
```bash
npm install
npm run dev
```
