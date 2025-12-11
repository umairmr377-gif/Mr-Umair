# Portfolio - Professional Portfolio

A modern, responsive portfolio built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and shadcn/ui. Features a dark-modern + ancient fusion theme with dark parchment backgrounds and muted gold accents.

## Features

- ✨ Modern and clean design with ancient-inspired aesthetics
- 🎨 Custom dark parchment theme with golden accents
- 🎭 Smooth animations with Framer Motion
- 📱 Fully responsive layout (desktop, tablet, mobile)
- 🧩 Reusable UI components with shadcn/ui
- ⚡ Built with Next.js 14 App Router
- 🔒 TypeScript for type safety
- 🎨 Serif fonts for headings, sans-serif for body text

## Getting Started

### Prerequisites

- Node.js 18+ and npm installed

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
portfolio/
├── app/
│   ├── components/
│   │   ├── ui/                 # shadcn/ui components
│   │   ├── Navbar.tsx          # Navigation component
│   │   ├── Footer.tsx          # Footer component
│   │   ├── Hero.tsx            # Hero section
│   │   ├── About.tsx           # About section
│   │   ├── ExperienceTimeline.tsx  # Experience timeline
│   │   ├── Contact.tsx         # Contact section
│   │   └── SectionWrapper.tsx  # Reusable section wrapper
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Main page
│   └── globals.css             # Global styles and theme
├── lib/
│   ├── utils.ts                # Utility functions
│   └── animation.ts            # Framer Motion variants
├── public/
│   └── assets/                 # Images and static assets
└── package.json
```

## Sections

- **Navbar**: Fixed navigation with mobile menu and theme toggle
- **Hero**: Introduction with name, title, and profile image
- **About**: Professional summary and core skills
- **Experience**: Timeline of career experience with alternating cards
- **Projects**: Showcase of projects (placeholder content)
- **Contact**: Contact form and contact information with resume download
- **Footer**: Copyright and social links

## Customization

### Theme Colors

Edit `app/globals.css` to customize the color scheme:

```css
:root {
  --color-background: 35 25% 10%;  /* Dark parchment */
  --color-text: 35 15% 92%;        /* Off-white */
  --color-accent: 45 65% 55%;      /* Muted gold */
  /* ... */
}
```

### Content

- Update personal information in component files
- Replace placeholder content with your own
- Add your images to `public/assets/`
- Add your resume PDF to `public/assets/Resume.pdf`

### Navigation

Edit the `navLinks` array in `app/components/Navbar.tsx` to customize navigation items.

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- [Next.js 14](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Lucide React](https://lucide.dev/) - Icons

## Deployment

This project can be deployed on Vercel, Netlify, or any platform that supports Next.js.

```bash
npm run build
```

## License

MIT
