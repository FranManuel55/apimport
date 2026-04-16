# APImport - Landing Page

Landing page profesional para APImport, bazar de productos importados en Mendoza, Argentina.

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css    # Tailwind imports & custom styles
│   ├── layout.tsx     # Root layout with metadata
│   └── page.tsx       # Main landing page
├── components/
│   ├── Header.tsx     # Fixed navigation header
│   ├── Hero.tsx       # Hero section with CTA
│   ├── Products.tsx   # Products showcase
│   ├── SocialProof.tsx # Customer reviews
│   ├── Contact.tsx    # Contact form
│   ├── Footer.tsx     # Site footer
│   └── WhatsAppButton.tsx # Floating WhatsApp CTA
└── lib/
    └── utils.ts       # Utility functions
```

## Features

- Mobile-first responsive design
- Smooth animations with Framer Motion
- WhatsApp floating button
- Instagram integration placeholders
- Google Maps reviews section
- Contact form
- SEO optimized

## Customization

### Logo
Replace the logo placeholder in `src/components/Header.tsx` and `src/components/Hero.tsx` with your actual logo.

### Instagram Images
Update the image placeholders in `src/components/Products.tsx` with actual product images from your Instagram.

### WhatsApp Number
Update the phone number in `WhatsAppButton.tsx` and other components as needed.

## Color Palette

- Primary: `#ffffff` (White)
- Secondary: `#153265` (Deep Blue)
- Accent: `#000000` (Black)
