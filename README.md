# Agentic Capabilities Experience

This repository contains a Next.js and Tailwind CSS site that showcases what an autonomous AI engineer can deliver end to end. The experience highlights example engagements, delivery metrics, and the build loop the agent follows from scoping through deployment.

## Tech Stack

- Next.js (App Router, TypeScript)
- Tailwind CSS via the new `@tailwindcss/postcss` plugin pipeline
- React server components with interactive client islands

## Local Development

```bash
cd webapp
npm install
npm run dev
```

Visit http://localhost:3000 to view the site.

## Production Build

```bash
cd webapp
npm run build
npm start
```

## Project Layout

```
webapp/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Global layout and metadata
│   │   └── page.tsx          # Main landing page
│   ├── components/           # Reusable UI building blocks
│   └── data/                 # Structured capability content
├── public/                   # Static assets
└── package.json              # Scripts and dependencies
```

## Key Features

- Hero section with real-time style metrics
- Interactive capability explorer with category and depth filters
- Delivery loop cards summarizing the execution framework
- Deployment-ready configuration for Vercel

Feel free to adapt the content or extend the component library to match your own agent capabilities.
