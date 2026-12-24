# Capsule

My portfolio site. Visitors browse the projects by turning the handle of a capsule machine, either by scrolling or by dragging the handle.

**Live site:** https://sooyoungkim.vercel.app

## Overview

The home page is a capsule machine. The first turn of the handle opens my introduction, and the second drops a capsule for each project. Each card opens a case study, and every project can also be opened directly from the Work page.

I designed the site and wrote the code. The machine and capsule images and videos were generated with Higgsfield.

## Scroll and drag interactions

- Scrolling down advances the animation and scrolling up rewinds it.
- Dragging the handle with a mouse or pen does the same thing. On touchscreens, swiping scrolls through the animation.
- Each project card is a standard link, so it can be reached with Tab and opened with Enter.

## Animation architecture

Scrolling and dragging control one animation timeline. The angle of the handle is mapped to the scroll position, and each step of the sequence stores its start and end as values between 0 and 1.

| Path | What it holds |
| --- | --- |
| `lib/anim/sequence.ts` | The steps of the home sequence and their positions on the timeline |
| `lib/anim/geometry.ts`, `lib/anim/capsule-layout.json` | Where the machine, the handle and the capsules sit |
| `lib/scroll/LenisProvider.tsx` | Smooth scrolling, shared with GSAP ScrollTrigger |
| `components/hero/` | The opening, the capsule sequence, the introduction and the project cards |
| `components/machine/` | The machine itself |

## Content

Each project has one MDX file in `content/projects/`. Its frontmatter is validated with zod in `lib/projects.ts`, and the site uses it to build the capsule, the project card, the Work listing and the case study page.

## Accessibility and reduced motion

- With reduced motion enabled, the home page shows a still image and a grid of project links instead of the animation (`components/hero/HeroStatic.tsx`).
- Project text colors on white have a minimum contrast ratio of 4.5:1.
- Tested in desktop Chromium and in Safari on an iPhone simulator. Not yet checked in desktop Safari or on physical phones.

## Tech stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- GSAP ScrollTrigger
- Lenis
- MDX with zod-validated frontmatter

## Local development

Make sure Node.js and npm are installed.

```bash
git clone https://github.com/sooyouk4/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open:

```text
http://localhost:3000
```

No `.env` file or external credentials are required.

## Author

**Sooyoung Kim**
University of California, Berkeley
