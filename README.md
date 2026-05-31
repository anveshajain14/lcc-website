# Legal Campus Consultancy (LCC)

Premium responsive website template for a legal consultancy firm. Placeholder content only — replace with your brand copy.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Getting Started

```bash
cd lcc
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/              # Layout, globals, page
├── components/
│   ├── layout/       # Navbar, Footer, Loading, Cursor
│   ├── sections/     # All page sections
│   └── ui/           # Button, SectionHeading, etc.
├── hooks/
└── lib/              # Constants, animations, utils
```

## Customization

- **Content:** Edit `src/lib/constants.ts`
- **Colors:** Update CSS variables in `src/app/globals.css`
- **Images:** Replace Unsplash URLs in section components

## Build

```bash
npm run build
npm start
```
