# Capsule

Capsule is my personal portfolio website. I built it around a capsule machine that lets visitors browse my projects by scrolling or dragging the handle.

[Portfolio](https://sooyoungkim.vercel.app/) · [Work](https://sooyoungkim.vercel.app/work) · [Case study](https://sooyoungkim.vercel.app/work/portfolio)

## How It Works

The first turn of the handle opens a capsule with a short introduction. The second reveals the projects. Each project opens a case study with the background, my role, and the decisions I made along the way.

Visitors can also browse the projects directly from the Work page. With reduced motion enabled, the homepage displays a still image and a grid of project links.

## Project Background

I wanted visitors to try something I designed as soon as they opened my portfolio. Turning the handle of a capsule machine felt like a fun way to introduce each project.

I originally used capsules throughout the case studies, including around the project summaries. Once I added longer sections of text and screenshots, I decided to keep the capsules at the beginning and end of each case study.

## Scrolling and Dragging

Scrolling and dragging control the same GSAP timeline. I mapped the angle of the handle to the scroll position so visitors can switch between the two without restarting the animation.

One issue I ran into was a small jump when the opening video switched to a still image. The glass sphere in the video was slightly wider and shorter, so I adjusted the two dimensions separately to line up the frames.

## Project Files

- `content/projects` contains the MDX files for the case studies. Each file also provides the information used on the homepage and Work page.
- `public/machine` contains the images and videos for the capsule machine.
- `public/projects` contains the media for individual projects.

## Tech Stack

- Next.js, React, and TypeScript
- Tailwind CSS
- GSAP ScrollTrigger and Lenis
- MDX

## Running Locally

Install Node.js and npm, then run the following commands.

```bash
git clone https://github.com/sooyouk4/portfolio.git
cd portfolio
npm install
npm run dev
```

Open http://localhost:3000 in your browser. If that port is in use, follow the URL printed in your terminal.

## Design and Development

I designed the layouts in Figma and implemented the scrolling and dragging interactions. I used Higgsfield to generate the images and videos of the capsule machine and capsules.

## Author

[Sooyoung Kim](https://sooyoungkim.vercel.app/)  
University of California, Berkeley
