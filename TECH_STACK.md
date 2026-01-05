# Technical Stack Documentation

Comprehensive technical documentation for TechVoid template.

---

## 📋 Table of Contents

1. [Technology Overview](#technology-overview)
2. [Framework & Core](#framework--core)
3. [Styling & UI](#styling--ui)
4. [Architecture](#architecture)
5. [Components](#components)
6. [State Management](#state-management)
7. [Performance](#performance)
8. [Deployment](#deployment)

---

## 🚀 Technology Overview

### Stack Summary

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| Framework | Next.js | 15.5.9 | React framework with SSR/SSG |
| Language | TypeScript | 5.0 | Type-safe JavaScript |
| Styling | Tailwind CSS | 3.4 | Utility-first CSS framework |
| Animations | Framer Motion | 11.15.0 | Animation library |
| Icons | Lucide React | 0.462.0 | Icon components |
| Fonts | Google Fonts | - | Inter & Poppins |

---

## ⚛️ Framework & Core

### Next.js 15.5.9

**Why Next.js?**
- Server-Side Rendering (SSR) for better SEO
- Static Site Generation (SSG) for optimal performance
- Built-in routing with App Router
- Image optimization
- Fast refresh during development
- Production-ready out of the box

**Features Used:**
- ✅ App Router (not Pages Router)
- ✅ Server Components by default
- ✅ Client Components with 'use client'
- ✅ File-based routing
- ✅ Layout system
- ✅ Metadata API for SEO
- ✅ Next/Image for optimization
- ✅ Next/Link for client-side navigation

**App Router Structure:**

```
src/app/
├── layout.tsx           # Root layout (applies to all pages)
├── page.tsx             # Home page (/)
├── globals.css          # Global styles
├── home-futuristic/
│   └── page.tsx         # /home-futuristic
├── about/
│   └── page.tsx         # /about
└── [other-pages]/
```

**Key Concepts:**

1. **Layouts**
```typescript
// src/app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
```

2. **Pages**
```typescript
// src/app/page.tsx
export default function HomePage() {
  return <div>Home content</div>
}
```

3. **Metadata**
```typescript
export const metadata: Metadata = {
  title: 'Page Title',
  description: 'Page description',
}
```

---

### TypeScript 5.0

**Benefits:**
- Type safety prevents runtime errors
- Better IDE autocomplete
- Self-documenting code
- Easier refactoring
- Catches bugs during development

**Configuration:**

```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

**Type Examples:**

```typescript
// Component Props
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
}

// Translation Keys
export interface TranslationKeys {
  nav: {
    home: string;
    about: string;
    // ...
  };
}

// Language Type
export type Language = 'en' | 'es' | 'fr' | 'de' | 'pt';
```

---

## 🎨 Styling & UI

### Tailwind CSS 3.4

**Why Tailwind?**
- Rapid development with utility classes
- Consistent design system
- Small production bundle (unused classes purged)
- Responsive design built-in
- Dark mode support
- Customizable configuration

**Configuration:**

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',  // Enable dark mode with class strategy
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#16a34a',  // Main green
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        secondary: {
          900: '#1e293b',
          // ...
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

**Utility Classes:**

```typescript
// Responsive
<div className="w-full md:w-1/2 lg:w-1/3">

// Dark Mode
<div className="bg-white dark:bg-gray-900">

// Hover States
<button className="bg-primary-600 hover:bg-primary-700">

// Custom Classes
<div className="container-custom">  // Defined in globals.css
```

**Custom Utilities:**

```css
/* src/app/globals.css */
@layer utilities {
  .container-custom {
    @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
  }
  
  .section-padding {
    @apply py-16 md:py-24 lg:py-32;
  }
}
```

---

### Framer Motion 11.15.0

**Animation Library:**
- Declarative animations
- Gesture support
- Layout animations
- SVG animations
- Exit animations

**Usage Examples:**

```typescript
import { motion } from 'framer-motion';

// Fade in animation
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>

// Hover effect
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click me
</motion.button>

// Scroll-triggered animation
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  Content appears on scroll
</motion.div>

// Stagger children
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

<motion.div variants={container} initial="hidden" animate="show">
  <motion.div variants={item}>Item 1</motion.div>
  <motion.div variants={item}>Item 2</motion.div>
  <motion.div variants={item}>Item 3</motion.div>
</motion.div>
```

---

### Lucide React 0.462.0

**Icon System:**
- 1000+ consistent icons
- Tree-shakeable (only imports used icons)
- Customizable size and color
- Accessible

**Usage:**

```typescript
import { Mail, Phone, MapPin, ArrowRight, Check } from 'lucide-react';

// Basic usage
<Mail className="w-6 h-6 text-primary-500" />

// With custom size
<Phone size={24} className="text-gray-600" />

// Animated
<motion.div whileHover={{ x: 5 }}>
  <ArrowRight className="w-5 h-5" />
</motion.div>
```

**Available Icons:**
- UI: Menu, X, ChevronDown, ArrowRight
- Contact: Mail, Phone, MapPin
- Social: Facebook, Twitter, Linkedin, Github, Instagram
- Features: Code, Cloud, Shield, Zap, Users
- Navigation: Home, Search, Settings, User

---

## 🏗️ Architecture

### Project Structure

```
TechVoid/
├── public/                    # Static assets
│   ├── favicon.ico
│   └── images/
│
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── layout.tsx        # Root layout
│   │   ├── page.tsx          # Home (Modern)
│   │   ├── globals.css       # Global styles
│   │   │
│   │   ├── home-futuristic/  # Variant pages
│   │   ├── home-corporate/
│   │   ├── home-creative/
│   │   │
│   │   ├── about/            # About pages
│   │   ├── about-futuristic/
│   │   ├── about-corporate/
│   │   ├── about-creative/
│   │   │
│   │   ├── services/         # Services pages
│   │   ├── blog/             # Blog pages
│   │   └── contact/          # Contact pages
│   │
│   ├── components/           # React components
│   │   ├── layout/
│   │   │   ├── Header.tsx   # Navigation header
│   │   │   └── Footer.tsx   # Footer
│   │   └── ui/              # Reusable UI components
│   │
│   ├── contexts/            # React Context
│   │   └── ThemeContext.tsx # Theme & language state
│   │
│   └── translations/        # i18n
│       └── index.ts         # Translation strings
│
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
├── next.config.ts           # Next.js configuration
├── package.json             # Dependencies
└── README.md                # Documentation
```

---

### Design Patterns

**1. Component Pattern:**
- Small, reusable components
- Single responsibility principle
- Props for customization
- TypeScript interfaces for type safety

**2. Layout Pattern:**
- Header/Footer in root layout
- Consistent structure across pages
- Layout composition

**3. Context Pattern:**
- ThemeContext for global state
- Language selection
- Theme (dark/light) toggling
- Persistent storage with localStorage

**4. Variant Pattern:**
- URL-based variant detection
- Style mapping objects
- Automatic Header/Footer styling
- Consistent variant experience

---

## 🧩 Components

### Header Component

**Location:** `src/components/layout/Header.tsx`

**Responsibilities:**
- Navigation menu
- Variant detection from URL
- Language selector
- Theme toggle
- Mobile responsive menu
- Dropdown menus for page variants

**Key Features:**

```typescript
// Variant detection
const getVariant = () => {
  if (pathname.includes('-futuristic')) return 'futuristic';
  if (pathname.includes('-corporate')) return 'corporate';
  if (pathname.includes('-creative')) return 'creative';
  return 'modern';
};

// Style mapping
const variantStyles = {
  modern: { base: '...', text: '...', hover: '...' },
  futuristic: { base: '...', text: '...', hover: '...' },
  corporate: { base: '...', text: '...', hover: '...' },
  creative: { base: '...', text: '...', hover: '...' },
};

// Apply styles
const variant = getVariant();
const styles = variantStyles[variant];
```

**State:**
- `isMobileMenuOpen`: Mobile menu toggle
- `openDropdown`: Track which dropdown is open
- `isScrolled`: Detect scroll for sticky header

---

### Footer Component

**Location:** `src/components/layout/Footer.tsx`

**Responsibilities:**
- Site map links
- Contact information
- Social media links
- Variant-aware styling
- Copyright information

**Features:**
- Same variant detection as Header
- Responsive grid layout (6 columns → 2 → 1)
- Link organization by category
- Social media icon buttons

---

### Theme Context

**Location:** `src/contexts/ThemeContext.tsx`

**Provides:**
```typescript
interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationKeys;
}
```

**Usage:**
```typescript
import { useTheme } from '@/contexts/ThemeContext';

function MyComponent() {
  const { theme, toggleTheme, language, setLanguage, t } = useTheme();
  
  return (
    <div>
      <h1>{t.nav.home}</h1>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <button onClick={() => setLanguage('es')}>Spanish</button>
    </div>
  );
}
```

**Persistence:**
- Saves to localStorage
- Loads on mount
- Syncs across tabs

---

## ⚡ Performance

### Optimization Techniques

**1. Next.js Image Optimization:**
```typescript
import Image from 'next/image';

<Image
  src="/image.jpg"
  alt="Description"
  width={800}
  height={600}
  placeholder="blur"  // Blur placeholder while loading
  priority          // Load immediately for above-fold
/>
```

**2. Code Splitting:**
- Automatic with Next.js App Router
- Each page is a separate chunk
- Dynamic imports for heavy components

```typescript
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
  ssr: false,  // Client-side only
});
```

**3. Font Optimization:**
```typescript
import { Inter, Poppins } from 'next/font/google';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',  // Font swap strategy
});
```

**4. Tailwind Purging:**
- Automatically removes unused CSS
- Production bundle only includes used classes
- Configured in tailwind.config.ts

**5. Static Generation:**
- Pages are pre-rendered at build time
- Fast load times
- SEO-friendly

---

### Performance Metrics

**Target Scores:**
- Lighthouse Performance: 90+
- First Contentful Paint (FCP): < 1.8s
- Largest Contentful Paint (LCP): < 2.5s
- Time to Interactive (TTI): < 3.8s
- Cumulative Layout Shift (CLS): < 0.1

---

## 🚀 Deployment

### Build Process

```bash
# Production build
npm run build

# Output:
# - Optimized JavaScript bundles
# - Minified CSS
# - Optimized images
# - Static HTML pages
```

**Build Output:**
```
.next/
├── static/              # Static assets
│   ├── chunks/         # JavaScript chunks
│   ├── css/            # CSS files
│   └── media/          # Optimized images
├── server/             # Server files
└── cache/              # Build cache
```

---

### Deployment Platforms

**Vercel (Recommended):**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

**Netlify:**
```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

**Traditional Hosting:**
```bash
# Build
npm run build

# Start server
npm start

# Or export static site
next export
```

---

### Environment Variables

Create `.env.local`:

```bash
# Site Configuration
NEXT_PUBLIC_SITE_URL=https://yoursite.com
NEXT_PUBLIC_SITE_NAME=Your Company

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# API Keys (optional)
NEXT_PUBLIC_API_KEY=your-api-key
```

**Usage:**
```typescript
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
```

---

## 🔧 Development

### Scripts

```json
{
  "scripts": {
    "dev": "next dev",              // Development server
    "build": "next build",          // Production build
    "start": "next start",          // Production server
    "lint": "next lint",            // ESLint
    "type-check": "tsc --noEmit"   // TypeScript check
  }
}
```

### Development Workflow

1. **Start dev server:** `npm run dev`
2. **Make changes:** Files auto-reload with Fast Refresh
3. **Type check:** `npm run type-check`
4. **Lint:** `npm run lint`
5. **Build test:** `npm run build`
6. **Test production:** `npm start`

---

### Browser Support

**Supported Browsers:**
- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)
- iOS Safari 12+
- Chrome Android (latest)

**Features:**
- Modern CSS (Grid, Flexbox, CSS Variables)
- ES6+ JavaScript features
- Polyfills not included (modern browsers only)

---

## 📊 Bundle Analysis

**Analyze bundle size:**

```bash
# Install analyzer
npm install --save-dev @next/bundle-analyzer

# Update next.config.ts
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({});

# Run analysis
ANALYZE=true npm run build
```

---

## 🔒 Security

**Best Practices:**
- No sensitive data in client-side code
- Environment variables for secrets
- HTTPS in production
- CSP headers (configure in next.config.ts)
- Regular dependency updates

---

## 📚 Dependencies

### Production Dependencies

```json
{
  "dependencies": {
    "next": "15.5.9",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "framer-motion": "^11.15.0",
    "lucide-react": "^0.462.0"
  }
}
```

### Dev Dependencies

```json
{
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/node": "^20.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "tailwindcss": "^3.4.1",
    "postcss": "^8.0.0",
    "autoprefixer": "^10.0.0",
    "eslint": "^8.0.0",
    "eslint-config-next": "15.5.9"
  }
}
```

---

## 🎓 Learning Resources

### Official Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev/)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)

### Tutorials
- Next.js Learn Course
- TypeScript for React Developers
- Tailwind CSS Fundamentals
- Framer Motion Crash Course

---

## 🐛 Troubleshooting

### Common Issues

**Type Errors:**
```bash
# Clear TypeScript cache
rm -rf .next
npm run type-check
```

**Build Errors:**
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

**Style Issues:**
```bash
# Rebuild Tailwind
npm run dev
# Tailwind rebuilds automatically
```

---

## 📞 Support

For technical questions:
- Email: support@techvoid-template.com
- Documentation: README.md
- Issues: Check common issues above

---

**Version:** 1.0.0  
**Last Updated:** January 2026  
**Next.js:** 15.5.9  
**Node.js Required:** 18+ or 20+
