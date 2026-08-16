# K.S. Charumathi — Portfolio

A React + Vite personal portfolio: Home, About, Education, Experience,
Projects, Skills, Certifications, Workshops (GROVEXA), Resume and Contact.
Static frontend only — no backend, no database.

## 1. Run it locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## 2. Replace your profile image

Swap the file at `src/assets/profile.jpg` with your new image (keep the same
filename, or update the `import profileImg from "../assets/profile.jpg"`
line in `src/pages/Home.jsx` and `src/pages/About.jsx` if you rename it).

## 3. Replace/update your resume

Replace `public/Charumathi_Resume.pdf` with your new PDF. If you rename the
file, update `resumeUrl` in `src/data/portfolioData.js`.

## 4. Update projects, certifications, skills, etc.

Everything content-related lives in one file:
`src/data/portfolioData.js`

- Add a project → add an object to the `projects` array.
- Add a certificate → add an object to the `certifications` array (set
  `fileUrl` if you have a scan/PDF to show in the lightbox).
- Add an internship → add an object to the `experience` array.
- Update skills → edit the `skills` object.
- Update workshop topics/info → edit the `workshop` object.

You never need to touch component or page files for content changes.

## 5. Connect the contact form (optional)

The Contact page currently opens a pre-filled email via `mailto:` — no
backend required. To collect submissions directly (Formspree, Web3Forms or
EmailJS), open `src/pages/Contact.jsx` and replace the body of
`handleSubmit` with a `fetch()` call to your chosen provider. The form UI
and validation don't need to change.

## 6. Build the production version

```bash
npm run build
```

Output goes to `dist/`. Preview it locally with:

```bash
npm run preview
```

## 7. Deploy to Netlify

- Push this project to a GitHub repo.
- In Netlify: **Add new site → Import an existing project**.
- Build command: `npm run build`
- Publish directory: `dist`
- The included `public/_redirects` file already handles client-side routing.

## 8. Deploy to Vercel

- Push this project to a GitHub repo.
- In Vercel: **Add New Project → Import** the repo.
- Framework preset: **Vite** (auto-detected).
- Build command: `npm run build`, Output directory: `dist`.
- `vercel.json` (included) already handles client-side routing.

## 9. Deploy to GitHub Pages

GitHub Pages serves static files without SPA rewrite support out of the
box, so either use a `HashRouter` instead of `BrowserRouter` in
`src/main.jsx`, or add a `404.html` redirect trick. Netlify or Vercel are
the simpler options above.
