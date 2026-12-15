# Harshavarthini S: Portfolio (React + Vite)

## Run
    npm install
    cp .env.example .env     # add your Formspree form ID
    npm run dev              # http://localhost:5173
    npm run build            # production build in /dist

## Edit content
- src/data/profile.js: contact details, links, resume path, profile photo
- src/data/skills.js, projects.js, timeline.js: skills, projects (add GitHub/demo URLs), experience, education, certificates
- Resume file: replace public/resume.pdf (or change resumePath)
- Profile photo: put it in public/ and set profileImage

## Contact form
Create a free form at formspree.io, copy the ID into VITE_FORMSPREE_ID.

## Deploy
Vercel: push to GitHub, import the repo at vercel.com, add env var VITE_FORMSPREE_ID, deploy (Vite preset auto-detected).
Netlify: import the repo, build command `npm run build`, publish directory `dist`, add VITE_FORMSPREE_ID under Site settings > Environment variables.
