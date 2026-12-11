# Irfana Banu H — React Portfolio

A responsive, animated portfolio built with React, Vite, Framer Motion, Lucide icons, and custom CSS.

## 1. Install the requirements

1. Install **Node.js LTS** from https://nodejs.org/
2. Open a terminal / Command Prompt.
3. Check that Node and npm are installed:

```bash
node -v
npm -v
```

## 2. Run the website locally

1. Extract `irfana-portfolio.zip`.
2. Open the extracted `irfana-portfolio` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## 3. Project structure

```text
irfana-portfolio/
├── public/
│   ├── irfana-portrait.png
│   └── Irfana_Banu_Resume.pdf
├── src/
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```

- `src/main.jsx` — all React sections, content, navigation, and animations.
- `src/styles.css` — colors, layout, responsive design, and visual effects.
- `public/irfana-portrait.png` — supplied portrait used in the animated hero.
- `public/Irfana_Banu_Resume.pdf` — resume download linked from the website.

## 4. Build for publishing

```bash
npm run build
```

Vite creates a production-ready `dist/` folder.

## 5. Publish free with Netlify (easy method)

1. Create a free account at https://www.netlify.com/
2. Run `npm run build` in your project.
3. Open Netlify and choose **Add new site → Deploy manually**.
4. Drag the generated `dist` folder into the deploy area.
5. Netlify gives you a public website URL. You can change the site name in Site settings.

### Alternative: Vercel

1. Push the project folder to a GitHub repository.
2. Sign in at https://vercel.com/ with GitHub.
3. Choose **Add New → Project**, import the repository.
4. Keep the framework as Vite, build command `npm run build`, output directory `dist`.
5. Click Deploy. Vercel provides a public URL.

## 6. Editing the content

Open `src/main.jsx` in VS Code. Update the profile text, education, experience, skills, certificates, contact links, and project details there.

### Small note
The portrait currently has a gentle floating / tilt animation. This is a visual CSS/Framer Motion effect applied to the supplied photo, not a generated live-action video. Contact information and wording are transcribed from the supplied resume; please double-check the email address before publishing.
