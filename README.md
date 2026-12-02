<h1 align="center">Shreya Mhatre — Portfolio</h1>

<p align="center">
  <b>An interactive, scroll-driven portfolio: a studio hero, projects on a laptop screen, and page-to-page reveals.</b>
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white" />
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-18%2B-5FA04E?style=flat&logo=nodedotjs&logoColor=white" />
  <img alt="Express" src="https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white" />
  <img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white" />
</p>

<p align="center">
  <b>👩‍💻 AI-ML &amp; Cloud Engineer</b> &nbsp;|&nbsp; <b>🎓 B.Tech Computer Engineering, Pillai College of Engineering</b>
</p>

<p align="center">
  <b>🐙 <a href="https://github.com/shreya09032006">GitHub</a></b> &nbsp;|&nbsp;
  <b>💼 <a href="https://www.linkedin.com/in/shreya-mhatre-a62abb335">LinkedIn</a></b> &nbsp;|&nbsp;
  <b>✉️ <a href="mailto:mhatreshreya111@gmail.com">Email</a></b>
</p>

<p align="center">
  <b>🚀 Featured projects:</b> <a href="#projects-featured">Study Genie · CuraSense AI · InkLens · Moodbee</a>
</p>

<p align="center">
  <img src="docs/screenshots/01-studio.png" alt="Studio / hero" />
</p>

## Highlights

- **Studio hero** with a layered portrait, a swinging ID card and a scroll-driven intro.
- **Projects on a laptop**: four real projects slide sideways on a laptop screen (wheel, drag, swipe or arrow keys), each with description, tech stack and working links.
- **Page-to-page reveals**: Academics, Achievements, Experience and Contact open with a circular reveal. Scroll, swipe or use the pill navigation to move between them.
- **Academics**: semester-by-semester grade cards, CGPA, Class X and XII marks and a trend chart. Click a card to open it full size.
- **Achievements and Experience** as timelines, with certificates you can open in a lightbox.
- **Contact** cards for GitHub, LinkedIn, WhatsApp (opens a chat), email and a resume download.
- Responsive, respects reduced-motion settings.

## Screenshots

### Projects
Study Genie, CuraSense AI, InkLens and Moodbee. Each one shows its screenshot, summary, highlights, stack and links on the laptop screen.

![Projects on the laptop](docs/screenshots/02-projects.png)

### Academics
![Academics](docs/screenshots/03-academics.png)

### Achievements
![Achievements](docs/screenshots/04-achievements.png)

### Experience
![Experience](docs/screenshots/05-experience.png)

### Contact
![Contact](docs/screenshots/06-contact.png)

## Projects featured

| Project | What it is | Links |
| --- | --- | --- |
| **Study Genie** | Full-stack AI study app that turns Google Classroom material into exam-first notes, quizzes and flashcards | [Frontend](https://github.com/shreya09032006/AI-exam-notes-frontend1) · [Backend](https://github.com/shreya09032006/AI-exam-notes-backend) · [Video](https://lnkd.in/p/dKKamrRB) |
| **CuraSense AI** | ML health-education app: heart disease, diabetes and breast cancer risk, plus lab-report and ECG reading | [Live site](https://code-alpha-disease-prediction-sigma.vercel.app) · [Code](https://github.com/shreya09032006/CodeAlpha_DiseasePrediction) · [Video](https://lnkd.in/p/d-cyCzYN) |
| **InkLens** | Handwriting recognition (OCR) | [Code](https://github.com/shreya09032006/CodeAlpha_HandwrittenCharacterRecognition) · [Video](https://lnkd.in/p/dpEjrcjy) |
| **Moodbee** | Mood detection from voice and face | [Code](https://github.com/shreya09032006/CodeAlpha_EmotionRecognition) · [Video](https://lnkd.in/p/d-YxCrKn) |

## Tech stack

- **Front end:** React, TypeScript, Vite, Tailwind CSS, lucide-react. The hero and laptop scenes run on a hand-written animation engine (Web Animations API).
- **Back end:** Node.js, Express, Mongoose (MongoDB).
- **Tooling:** npm workspaces-style scripts with `concurrently`, `oxlint`, `tsc`.

## Getting started

Requires Node.js 18+ and a MongoDB instance (local or Atlas).

```bash
git clone https://github.com/shreya09032006/<this-repo>.git
cd <this-repo>
npm run install:all
cp server/.env.example server/.env     # then set MONGODB_URI
npm run dev                            # client on :5173, API on :5000 (proxied via /api)
```

`server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/portfolio
CLIENT_ORIGIN=http://localhost:5173
```

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the API and the Vite dev server together |
| `npm run build` | Type-checks and builds the client into `client/dist` |
| `npm start --prefix server` | Starts the API (with `NODE_ENV=production` it serves the built client) |

## Project structure

```text
client/
  public/                 images, certificates, project screenshots, resume.pdf
  src/
    components/
      heroEngine.ts       hero + laptop animation engine
      Haldoren.tsx        hero and laptop scenes
      ScreenShots.tsx     the project pages shown on the laptop screen
      Pages.tsx           Academics / Achievements / Experience / Contact overlays
      Academics.tsx  Achievements.tsx  Experience.tsx  Contact.tsx  Lightbox.tsx
      haldoren.css  pages.css
    data/                 all editable content (see below)
server/
  src/
    index.js              Express app (GET /api/health, POST /api/messages)
    models/  routes/      Mongoose model and routes
docs/screenshots/         images used in this README
```

## Editing the content

All text lives in `client/src/data/`:

| File | Controls |
| --- | --- |
| `projects.ts` | The four projects: images, descriptions, stack and links |
| `academics.ts` | Semesters, grades, certificates, hackathon item |
| `experience.ts` | Internships and certificates |
| `contact.ts` | Contact links (GitHub, LinkedIn, WhatsApp, email, resume) |

Replace `client/public/resume.pdf` with your real resume to update the download button. Project screenshots live in `client/public/projects/`.

## Deployment

Run `npm run build`, then start the server with `NODE_ENV=production npm start --prefix server`. Express serves the built client and the API from one process.

## License

Personal portfolio. Please don't copy the content, photos or certificates. The code structure is free to learn from.
