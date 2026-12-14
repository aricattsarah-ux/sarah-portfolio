# Sarah Roy Aricatt — Portfolio

A responsive single-page portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide icons.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
1. Extract the ZIP.
2. Open the extracted `sarah-portfolio` folder in VS Code.
3. Open the VS Code terminal in that folder.
4. Install dependencies:
   ```bash
   npm install
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```
6. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Personalize the portfolio
- Edit `src/data/portfolio.ts` to change the name, introduction, social links, skills, projects, experience and education.
- Replace `public/resume.pdf` with the latest resume PDF. Keep the filename `resume.pdf`, or update the download link in `src/App.tsx`.
- Replace the initials avatar in the hero with a real profile image if desired. Add the image to `public/` and update the hero component.
- The color tokens are CSS variables in `src/index.css` (`:root`). The current palette is deep burgundy `#5B2029`, burgundy `#762F3B`, warm beige `#E9D8CA`, cream `#F5F1EC`, grey `#77736F`, and charcoal `#33302F`.
- Font: Inter. It is loaded from Google Fonts; an internet connection is needed for the web font. A sans-serif fallback is included.

## Notes
- Content has been populated from the resume supplied for this portfolio. Verify dates, wording and links before publishing.
- The contact section uses a `mailto:` link. To receive messages through a website form, connect a form service or backend.
- The portfolio is frontend-only; it does not require a database or environment variables.
