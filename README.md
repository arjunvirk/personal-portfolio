# Arjun Virk · Portfolio

Personal portfolio showcasing Alphira Capital and Vault, plus MERN, core web and Claude skills.

**Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Framer Motion (`motion`) · GSAP + ScrollTrigger · Lenis smooth scroll
**Fonts:** Bricolage Grotesque (display), Instrument Serif (accents), Inter Tight (body), JetBrains Mono (labels)

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit the content

All text lives in `src/lib/data.ts`: your name, projects, skills and the Claude section.
Add your `email`, `github` and `linkedin` there to show them in the contact section
(the "Say hello" button appears once an email is set).

Project screenshots are in `public/projects/`. Set `NEXT_PUBLIC_SITE_URL` to your live address when you deploy, so share previews resolve.
