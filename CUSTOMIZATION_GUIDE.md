# Customization Guide

Complete guide to customizing TechVoid template for your brand and needs.

---

## 📋 Table of Contents

1. [Quick Customization](#quick-customization)
2. [Branding](#branding)
3. [Colors](#colors)
4. [Typography](#typography)
5. [Content](#content)
6. [Images](#images)
7. [Adding Languages](#adding-languages)
8. [Adding Pages](#adding-pages)
9. [Advanced Customization](#advanced-customization)

---

## ⚡ Quick Customization

### Top 5 Things to Customize First

1. **Logo & Brand Name** - Replace "TechVoid" with your company name
2. **Colors** - Update primary and secondary colors
3. **Content** - Replace placeholder text with your content
4. **Images** - Add your own images and photos
5. **Contact Information** - Update email, phone, address

---

## 🎨 Branding

### 1. Update Company Name

**Header Component** - `src/components/layout/Header.tsx`

```typescript
// Line ~115-125
<Link href="/" className="flex items-center space-x-2 group">
  <div className="...">
    <span className="text-white font-bold text-xl">T</span>  {/* Change initial */}
  </div>
  <span className="text-2xl font-bold font-heading ...">
    YourCompany  {/* Replace TechVoid */}
  </span>
</Link>
```

**Footer Component** - `src/components/layout/Footer.tsx`

```typescript
// Line ~100-110
<Link href="/" className="flex items-center space-x-2 mb-4 group">
  <div className="...">
    <span className="text-white font-bold text-xl">Y</span>  {/* Change initial */}
  </div>
  <span className="text-2xl font-bold font-heading ...">
    YourCompany  {/* Replace TechVoid */}
  </span>
</Link>
```

---

### 2. Update Logo

**Replace Logo Icon:**

Option 1: Update the text-based logo
```typescript
// Change the letter and background gradient
<div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-400 rounded-lg ...">
  <span className="text-white font-bold text-xl">Y</span>
</div>
```

Option 2: Use an image logo
```typescript
import Image from 'next/image';

<Link href="/" className="flex items-center space-x-2">
  <Image 
    src="/logo.png" 
    alt="Your Company" 
    width={40} 
    height={40}
    className="rounded-lg"
  />
  <span className="text-2xl font-bold">YourCompany</span>
</Link>
```

**Add logo file:**
1. Place `logo.png` in `/public` folder
2. Recommended size: 120x120px (retina: 240x240px)
3. Format: PNG with transparency or SVG

---

### 3. Update Favicon

1. Create favicon files using [realfavicongenerator.net](https://realfavicongenerator.net/)
2. Place in `/public` folder:
   - `favicon.ico`
   - `apple-touch-icon.png`
   - `favicon-16x16.png`
   - `favicon-32x32.png`

3. Update `src/app/layout.tsx`:
```typescript
export const metadata: Metadata = {
  title: 'Your Company Name',
  description: 'Your company description',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}
```

---

## 🎨 Colors

### Update Primary Color

TechVoid uses green (#16a34a) as primary. To change:

**Option 1: Tailwind Config (Recommended)**

Edit `tailwind.config.ts`:

```typescript
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',   // Lightest
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',  // Main color
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',  // Darkest
        },
        secondary: {
          // Your secondary colors
        },
      },
    },
  },
}
```

**Option 2: Find & Replace**

Search for all instances of:
- `primary-500` → `blue-500` (or your color)
- `primary-600` → `blue-600`
- `primary-400` → `blue-400`

---

### Update Variant Colors

**Modern Variant:**
Default uses green. Already customizable via Tailwind config.

**Futuristic Variant:**
Uses gray backgrounds with primary accent:
```typescript
// Already uses primary-* classes, will update automatically
```

**Corporate Variant:**
Uses neutral colors, minimal changes needed.

**Creative Variant:**
Edit gradient colors in pages:

```typescript
// Find in creative variant pages:
from-purple-600 to-pink-600  // Change to your colors
from-purple-50 via-pink-50 to-orange-50  // Background gradients
```

---

## ✍️ Typography

### Change Fonts

**1. Update Font Import** in `src/app/layout.tsx`:

```typescript
import { Inter } from 'next/font/google';
import { Roboto } from 'next/font/google';  // Add new font

const inter = Inter({ subsets: ['latin'] });
const roboto = Roboto({ 
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-roboto'
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.className} ${roboto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

**2. Update Tailwind Config** in `tailwind.config.ts`:

```typescript
export default {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Roboto', 'sans-serif'],  // Update
      },
    },
  },
}
```

---

### Font Sizes

Edit in `tailwind.config.ts`:

```typescript
export default {
  theme: {
    extend: {
      fontSize: {
        'hero': ['4.5rem', { lineHeight: '1.1' }],
        'display': ['3.5rem', { lineHeight: '1.2' }],
        // Add custom sizes
      },
    },
  },
}
```

---

## 📝 Content

### Update Home Page Content

**Modern Home** - `src/app/page.tsx`

Key sections to update:

```typescript
// Hero Section (line ~30-60)
<h1 className="...">
  Your Main Headline  {/* Update */}
</h1>
<p className="...">
  Your subheadline or tagline  {/* Update */}
</p>

// Services Section (line ~80-150)
const services = [
  {
    icon: Code,
    title: "Your Service 1",
    description: "Your service description"
  },
  // Add more services
];

// Stats Section (line ~180-220)
const stats = [
  { value: "500+", label: "Your Metric" },
  { value: "95%", label: "Your Achievement" },
  // Update with your numbers
];
```

**Repeat for Other Variants:**
- `src/app/home-futuristic/page.tsx`
- `src/app/home-corporate/page.tsx`
- `src/app/home-creative/page.tsx`

---

### Update About Page

**File:** `src/app/about/page.tsx` (and variants)

```typescript
// Company Description (line ~30-50)
<h1>About Your Company</h1>
<p>Your company story...</p>

// Team Members (line ~100-150)
const team = [
  {
    name: "John Doe",
    role: "CEO & Founder",
    image: "/team/john.jpg",
    bio: "Bio text..."
  },
  // Add your team members
];

// Company Values (line ~200-250)
const values = [
  {
    title: "Your Value",
    description: "Description..."
  },
  // Add your values
];
```

---

### Update Services Page

**File:** `src/app/services/page.tsx` (and variants)

```typescript
// Service Cards (line ~40-100)
const services = [
  {
    icon: Cloud,
    title: "Your Service",
    description: "Service description",
    features: [
      "Feature 1",
      "Feature 2",
      "Feature 3"
    ]
  },
  // Add all your services
];
```

---

### Update Contact Information

**Footer Component** - `src/components/layout/Footer.tsx`

```typescript
// Contact Info (line ~120-150)
<div className="space-y-3">
  <div className="flex items-center space-x-3">
    <Mail className="..." />
    <a href="mailto:your@email.com">  {/* Update */}
      your@email.com
    </a>
  </div>
  <div className="flex items-center space-x-3">
    <Phone className="..." />
    <a href="tel:+1234567890">  {/* Update */}
      +1 (234) 567-890
    </a>
  </div>
  <div className="flex items-center space-x-3">
    <MapPin className="..." />
    <span>Your Address</span>  {/* Update */}
  </div>
</div>
```

**Contact Page** - `src/app/contact/page.tsx`

```typescript
// Update contact cards (line ~50-100)
<Mail className="..." />
<h3>Email</h3>
<p>your@email.com</p>  {/* Update */}

<Phone className="..." />
<h3>Phone</h3>
<p>+1 (234) 567-890</p>  {/* Update */}

<MapPin className="..." />
<h3>Office</h3>
<p>Your Full Address</p>  {/* Update */}
```

---

## 🖼️ Images

### Add Your Images

**1. Place Images in Public Folder:**

```
public/
├── hero-bg.jpg          # Hero background
├── about-hero.jpg       # About page hero
├── team/                # Team photos
│   ├── member1.jpg
│   ├── member2.jpg
│   └── ...
├── blog/                # Blog images
│   ├── post1.jpg
│   └── ...
└── logo.png             # Your logo
```

**2. Update Image References:**

Using Next.js Image component (recommended):

```typescript
import Image from 'next/image';

<Image
  src="/your-image.jpg"
  alt="Description"
  width={800}
  height={600}
  className="..."
  priority  // For above-fold images
/>
```

**3. Optimize Images:**

Before uploading:
- Use WebP format for better compression
- Optimize with tools like [TinyPNG](https://tinypng.com/)
- Recommended max width: 2000px
- For hero images: 1920x1080px

---

### Update Background Images

**Hero Sections:**

```typescript
// CSS Background (replace with your image)
<section 
  className="..." 
  style={{ backgroundImage: 'url(/your-hero-bg.jpg)' }}
>
```

Or use Image component:

```typescript
<div className="relative">
  <Image
    src="/your-hero-bg.jpg"
    alt="Hero"
    fill
    className="object-cover"
    priority
  />
  <div className="relative z-10">
    {/* Content */}
  </div>
</div>
```

---

## 🌍 Adding Languages

### Add a New Language

**1. Add Translation Object** in `src/translations/index.ts`:

```typescript
// Add Italian translations
const it: TranslationKeys = {
  nav: {
    home: 'Home',
    about: 'Chi Siamo',
    services: 'Servizi',
    solutions: 'Soluzioni',
    blog: 'Blog',
    contact: 'Contatti',
  },
  homeVariants: {
    modern: 'Moderno',
    futuristic: 'Futuristico',
    corporate: 'Aziendale',
    creative: 'Creativo',
  },
  // ... translate all keys
};

// Add to translations object
export const translations = {
  en,
  es,
  fr,
  de,
  pt,
  it,  // Add new language
};
```

**2. Update Language Type:**

```typescript
export type Language = 'en' | 'es' | 'fr' | 'de' | 'pt' | 'it';  // Add 'it'
```

**3. Add Language Option in Header** - `src/components/layout/Header.tsx`:

```typescript
const languages: { code: Language; name: string; flag: string }[] = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },  // Add new language
];
```

---

## 📄 Adding Pages

### Add a New Page

**1. Create Page File:**

```bash
# Create new page folder
mkdir src/app/pricing

# Create page.tsx
touch src/app/pricing/page.tsx
```

**2. Create Page Component:**

```typescript
// src/app/pricing/page.tsx
'use client';

import { useTheme } from '@/contexts/ThemeContext';

export default function PricingPage() {
  const { t } = useTheme();

  return (
    <div className="min-h-screen pt-20">
      <div className="container-custom py-16">
        <h1 className="text-4xl font-bold">Pricing</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-4">
          Our pricing plans
        </p>
        
        {/* Your content */}
      </div>
    </div>
  );
}
```

**3. Create Variants (Optional):**

```bash
mkdir src/app/pricing-futuristic
mkdir src/app/pricing-corporate
mkdir src/app/pricing-creative

# Copy and customize page.tsx to each folder
```

**4. Add to Navigation:**

Update `src/components/layout/Header.tsx`:

```typescript
const navLinks = [
  { name: t.nav.home, path: '/', hasDropdown: true },
  { name: t.nav.about, path: '/about', hasDropdown: true },
  { name: t.nav.services, path: '/services', hasDropdown: true },
  { name: 'Pricing', path: '/pricing', hasDropdown: true },  // Add
  // ... rest
];

// Add pricing variants
const pageVariants = {
  // ... existing
  pricing: [
    { name: t.homeVariants.modern, path: '/pricing' },
    { name: t.homeVariants.futuristic, path: '/pricing-futuristic' },
    { name: t.homeVariants.corporate, path: '/pricing-corporate' },
    { name: t.homeVariants.creative, path: '/pricing-creative' },
  ],
};
```

**5. Add Translation Keys:**

```typescript
// src/translations/index.ts
const en: TranslationKeys = {
  nav: {
    // ... existing
    pricing: 'Pricing',  // Add
  },
  // ...
};
```

---

## 🔧 Advanced Customization

### Modify Tailwind Configuration

**Custom Spacing:**

```typescript
// tailwind.config.ts
export default {
  theme: {
    extend: {
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
    },
  },
}
```

**Custom Breakpoints:**

```typescript
export default {
  theme: {
    screens: {
      'xs': '475px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
      '3xl': '1920px',
    },
  },
}
```

---

### Add Custom Components

**1. Create Component File:**

```typescript
// src/components/ui/Button.tsx
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
}

export default function Button({ children, variant = 'primary', onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
        variant === 'primary'
          ? 'bg-primary-600 hover:bg-primary-700 text-white'
          : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
      }`}
    >
      {children}
    </button>
  );
}
```

**2. Use in Pages:**

```typescript
import Button from '@/components/ui/Button';

<Button variant="primary" onClick={() => console.log('clicked')}>
  Click Me
</Button>
```

---

### Modify Animations

**Framer Motion Variants:**

```typescript
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
};

<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={fadeInUp}
>
  Content
</motion.div>
```

---

### SEO Optimization

**Update Metadata:**

```typescript
// src/app/layout.tsx or any page
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Your Page Title | Your Company',
  description: 'Your page description for search engines',
  keywords: ['keyword1', 'keyword2', 'keyword3'],
  openGraph: {
    title: 'Your Page Title',
    description: 'Description for social sharing',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Page Title',
    description: 'Description for Twitter',
    images: ['/twitter-image.jpg'],
  },
};
```

---

## 🎨 Variant-Specific Styling

### Customize Variant Styles

**Header Variant Styles** - `src/components/layout/Header.tsx`:

```typescript
const variantStyles = {
  modern: {
    base: 'your-custom-classes',
    text: 'your-custom-classes',
    // ... customize
  },
  futuristic: {
    base: 'your-custom-classes',
    // ... customize
  },
  corporate: {
    // ... customize
  },
  creative: {
    // ... customize
  },
};
```

**Footer Variant Styles** - `src/components/layout/Footer.tsx`:

Same approach as Header, customize the `variantStyles` object.

---

## 📋 Checklist

Before launching:

- [ ] Updated company name everywhere
- [ ] Changed logo and favicon
- [ ] Updated colors to match brand
- [ ] Replaced all placeholder content
- [ ] Added real images
- [ ] Updated contact information
- [ ] Tested all links
- [ ] Checked responsive design
- [ ] Tested dark mode
- [ ] Reviewed all variants
- [ ] Added real team members
- [ ] Updated social media links
- [ ] Set up analytics
- [ ] Configured SEO metadata
- [ ] Tested forms
- [ ] Verified translations

---

## 💡 Pro Tips

1. **Use Version Control:** Track changes with Git
2. **Test Locally First:** Always test before deploying
3. **Mobile First:** Design for mobile, enhance for desktop
4. **Optimize Images:** Use WebP and proper sizes
5. **Keep Consistency:** Maintain design consistency across variants
6. **Document Changes:** Keep notes of customizations
7. **Backup Regularly:** Keep backups before major changes

---

## 📞 Need Help?

For customization assistance:
- Email: support@techvoid-template.com
- Check [User Manual](./USER_MANUAL.md)
- Review [Tech Stack](./TECH_STACK.md)

---

**Next:** [Tech Stack Documentation](./TECH_STACK.md) → Technical details
