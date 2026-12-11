# Aditya Naresh: Portfolio

Personal portfolio built with React, Vite, Tailwind CSS and React Three Fiber (a 3D island you can rotate on the home page).

Live: https://adityanaresh.vercel.app/

## Pages
- **Home**: interactive 3D scene with an intro, a short summary and an availability badge.
- **About**: highlights, grouped skills with icons, professional and earlier experience, education, open source.
- **Projects**: Tutor Connect, GreatKart and smaller projects, each with stack tags and links to the live demo and code.
- **Contact**: message form (EmailJS) with a 3D fox.

## Run locally
```bash
npm install
npm run dev
```

Create a `.env` file for the contact form:
```
VITE_APP_EMAILJS_SERVICE_ID=...
VITE_APP_EMAILJS_TEMPLATE_ID=...
VITE_APP_EMAILJS_PUBLIC_KEY=...
```

## Content
All text, skills, experience and project data live in `src/constants/index.js`. Skill icons are in `src/assets/icons` (brand icons from Simple Icons, CC0; a few custom ones for DRF, django-ninja, WebSockets, webhooks and the healthcare tools).
