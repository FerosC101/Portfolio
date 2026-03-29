# Anjo Villar Portfolio

A modern, responsive single-page personal portfolio built with **Next.js (App Router)**, **Tailwind CSS**, and **Framer Motion**.

## Features

- Dark, minimalist, professional UI
- Smooth scroll and section entrance animations
- Single-page layout with reusable components
- Projects grid with dynamic detail pages at `/projects/[slug]`
- Competitions & achievements cards
- Affiliations and experience cards
- Categorized skills section
- Contact form + social links
- Mobile-first responsive design

## Tech Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- Framer Motion
- TypeScript

## Project Structure

```text
src/
├── app/
│   ├── not-found.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── projects/
│       └── [slug]/
│           └── page.tsx
├── components/
│   ├── cards/
│   │   ├── AchievementCard.tsx
│   │   ├── ExperienceCard.tsx
│   │   ├── ProjectCard.tsx
│   │   └── SkillCategoryCard.tsx
│   ├── layout/
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   ├── sections/
│   │   ├── AboutSection.tsx
│   │   ├── AchievementsSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SectionDivider.tsx
│   │   └── SkillsSection.tsx
│   └── ui/
│       ├── AnimatedSection.tsx
│       └── SectionHeading.tsx
└── data/
	└── portfolio.ts
```

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production Build

```bash
npm run build
npm run start
```
