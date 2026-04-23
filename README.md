# Ishita Katiyar — Portfolio

Personal portfolio website built with Astro, Tailwind CSS, Three.js, and GSAP. Features a space theme with animated star field, glassmorphism cards, scroll-reveal animations, and a custom glowing cursor.

## Tech Stack

- **Framework**: [Astro](https://astro.build) v4
- **Styling**: Tailwind CSS
- **Animations**: GSAP + ScrollTrigger
- **3D Background**: Three.js
- **Icons**: Devicons CDN + Lucide
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js v18+

### Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) in your browser.

### Build for Production

```bash
npm run build
```

The static output is generated in `dist/`.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
ishita-portfolio/
├── public/
│   └── Ishita_Katiyar_Resume.pdf     # Add your resume here
├── src/
│   ├── components/
│   │   ├── Navbar.astro
│   │   ├── Hero.astro
│   │   ├── About.astro
│   │   ├── Experience.astro
│   │   ├── Projects.astro
│   │   ├── Skills.astro
│   │   ├── Education.astro
│   │   └── Contact.astro
│   ├── layouts/
│   │   └── BaseLayout.astro
│   └── pages/
│       └── index.astro
├── astro.config.mjs
├── tailwind.config.mjs
└── vercel.json
```

## Deployment (Vercel)

1. Push to GitHub
2. Import repo in [vercel.com](https://vercel.com)
3. Vercel auto-detects Astro — click **Deploy**

Or use the CLI:

```bash
npx vercel --prod
```

## Customization

- **Resume**: Replace `public/Ishita_Katiyar_Resume.pdf` with your resume
- **Contact form**: Update the Formspree endpoint in `src/components/Contact.astro`
- **Projects**: Edit the `projects` array in `src/components/Projects.astro`
- **Colors**: Tweak the palette in `tailwind.config.mjs` and CSS variables in `BaseLayout.astro`
