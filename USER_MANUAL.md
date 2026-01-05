# TechVoid User Manual

Complete guide to using all features of the TechVoid template.

---

## 📋 Table of Contents

1. [Getting Started](#getting-started)
2. [Design Variants](#design-variants)
3. [Navigation System](#navigation-system)
4. [Multi-Language Support](#multi-language-support)
5. [Dark Mode](#dark-mode)
6. [Page Structure](#page-structure)
7. [Components](#components)
8. [Best Practices](#best-practices)

---

## 🚀 Getting Started

### What is TechVoid?

TechVoid is a premium Next.js template with **4 unique design variants** for every page. Instead of a single design, you get 4 different aesthetics to choose from or showcase to your clients.

### Key Concepts

**Design Variants:**
- Every page exists in 4 design styles
- Header and Footer automatically match the page variant
- Easy switching between variants

**Multi-Language:**
- Built-in support for 5 languages
- Easy to add more languages
- Persistent language selection

**Theme System:**
- Light and Dark modes
- Consistent across all variants
- User preference saved

---

## 🎨 Design Variants

TechVoid includes 4 distinct design variants, each with its own personality and use case.

### 1. Modern Variant (Default)

**Visual Style:**
- Clean, contemporary design
- Primary color: Green (#16a34a)
- White backgrounds with subtle shadows
- Professional and approachable

**Best For:**
- General IT services
- Startups and SMBs
- Modern tech companies
- General purpose websites

**URLs:**
```
/                    - Home (Modern)
/about               - About (Modern)
/services            - Services (Modern)
/solutions           - Solutions (Modern)
/blog                - Blog (Modern)
/contact             - Contact (Modern)
```

**Header/Footer:**
- White background with shadow
- Gray text colors
- Green accent on hover
- Subtle animations

---

### 2. Futuristic Variant

**Visual Style:**
- Dark cyberpunk aesthetic
- Glowing green neon effects
- Dark backgrounds (#1f2937, #111827)
- High-tech, cutting-edge feel

**Best For:**
- Cybersecurity companies
- AI/ML services
- Gaming tech
- Innovation-focused brands
- Blockchain/Crypto

**URLs:**
```
/home-futuristic     - Home (Futuristic)
/about-futuristic    - About (Futuristic)
/services-futuristic - Services (Futuristic)
/solutions-futuristic - Solutions (Futuristic)
/blog-futuristic     - Blog (Futuristic)
/contact-futuristic  - Contact (Futuristic)
```

**Header/Footer:**
- Dark gray/black background
- Glowing green borders
- Neon hover effects
- Backdrop blur
- Shadow glows

---

### 3. Corporate Variant

**Visual Style:**
- Formal, enterprise design
- Light backgrounds (white/gray-100)
- Strong borders and shadows
- Professional structure

**Best For:**
- Enterprise clients
- B2B services
- Consulting firms
- Financial services
- Legal/compliance sectors

**URLs:**
```
/home-corporate      - Home (Corporate)
/about-corporate     - About (Corporate)
/services-corporate  - Services (Corporate)
/solutions-corporate - Solutions (Corporate)
/blog-corporate      - Blog (Corporate)
/contact-corporate   - Contact (Corporate)
```

**Header/Footer:**
- White background in light mode
- Gray-100 background in light mode
- Strong 2px borders
- Professional spacing
- Formal typography

---

### 4. Creative Variant

**Visual Style:**
- Vibrant gradient backgrounds
- Purple, pink, and orange colors
- Glassmorphism effects
- Playful, artistic elements
- Rounded corners (rounded-2xl)

**Best For:**
- Creative agencies
- Design studios
- Marketing companies
- Innovative startups
- Brand-focused businesses

**URLs:**
```
/home-creative       - Home (Creative)
/about-creative      - About (Creative)
/services-creative   - Services (Creative)
/solutions-creative  - Solutions (Creative)
/blog-creative       - Blog (Creative)
/contact-creative    - Contact (Creative)
```

**Header/Footer:**
- Glassmorphism header (semi-transparent blur)
- Gradient backgrounds
- Purple/pink color scheme
- Border-4 with gradient colors
- Artistic animations

---

## 🧭 Navigation System

### Main Navigation Menu

The header includes main navigation links:

1. **Home** (Dropdown)
   - Modern
   - Futuristic
   - Corporate
   - Creative

2. **About** (Dropdown)
   - Modern
   - Futuristic
   - Corporate
   - Creative

3. **Services** (Dropdown)
   - Modern
   - Futuristic
   - Corporate
   - Creative

4. **Solutions** (Dropdown)
   - Modern
   - Futuristic
   - Corporate
   - Creative

5. **Blog** (Dropdown)
   - Modern
   - Futuristic
   - Corporate
   - Creative

6. **Contact** (Dropdown)
   - Modern
   - Futuristic
   - Corporate
   - Creative

### Variant Auto-Detection

**Smart Header/Footer System:**
- Header and Footer detect the current page URL
- Automatically apply matching design variant
- Seamless user experience

**How It Works:**
```
URL: /services-futuristic
Result: Header and Footer use Futuristic styles

URL: /about-corporate
Result: Header and Footer use Corporate styles

URL: /contact (no suffix)
Result: Header and Footer use Modern (default) styles
```

### Mobile Navigation

**Responsive Hamburger Menu:**
- Tap menu icon (☰) to open
- Full-screen overlay
- Same variant options
- Smooth animations

**Mobile Features:**
- Touch-friendly buttons
- Easy variant switching
- Language selector
- Theme toggle

---

## 🌐 Multi-Language Support

TechVoid includes built-in translations for 5 languages.

### Available Languages

| Language | Code | Flag | Status |
|----------|------|------|--------|
| English | en | 🇬🇧 | ✅ Complete |
| Spanish | es | 🇪🇸 | ✅ Complete |
| French | fr | 🇫🇷 | ✅ Complete |
| German | de | 🇩🇪 | ✅ Complete |
| Portuguese | pt | 🇵🇹 | ✅ Complete |

### How to Change Language

**Desktop:**
1. Click the globe icon (🌐) in header
2. Select language from dropdown
3. Content instantly updates

**Mobile:**
1. Open hamburger menu
2. Tap language selector
3. Choose language

### What Gets Translated

- ✅ Navigation menu labels
- ✅ Page headings and subheadings
- ✅ Button text
- ✅ Form labels
- ✅ Footer links and sections
- ✅ Common UI elements

### Language Persistence

- Selected language saved in browser
- Remembered on page reload
- Persists across pages
- Syncs across tabs

---

## 🌓 Dark Mode

Complete dark mode support across all variants and pages.

### How to Toggle Dark Mode

**Desktop:**
- Click sun icon (☀️) for Light mode
- Click moon icon (🌙) for Dark mode

**Mobile:**
- Open hamburger menu
- Tap theme toggle button

### Dark Mode Features

**Automatic Color Adjustments:**
- Background colors inverted
- Text colors adjusted for readability
- Border colors adapted
- Gradient colors modified
- Icons color-matched

**Variant-Specific Dark Modes:**

**Modern Dark:**
- Gray-900 backgrounds
- Gray-300 text
- Subtle shadows

**Futuristic Dark:**
- Already dark by design
- Enhanced neon glows
- Brighter accent colors

**Corporate Dark:**
- Gray-900 backgrounds
- Professional contrast
- Maintained formality

**Creative Dark:**
- Dark purple/gray gradients
- Maintained vibrancy
- Adjusted glassmorphism

### Dark Mode Persistence

- User preference saved
- Remembers across sessions
- Syncs across tabs
- Instant switching

---

## 📄 Page Structure

### Home Pages

**Sections Included:**
1. **Hero Section**
   - Main headline
   - Subheadline
   - CTA buttons
   - Background animation

2. **Services Overview**
   - Service cards
   - Icons and descriptions
   - Hover effects

3. **Features Section**
   - Key features grid
   - Visual icons
   - Benefit descriptions

4. **Statistics Section**
   - Key metrics
   - Animated counters
   - Social proof

5. **Call-to-Action**
   - Final conversion section
   - Contact button

---

### About Pages

**Sections Included:**
1. **Company Overview**
   - Mission statement
   - Company values
   - Background info

2. **Team Section**
   - Team member cards
   - Photos and roles
   - Social links

3. **Timeline/History**
   - Company milestones
   - Achievement badges
   - Growth story

4. **Values & Culture**
   - Core values
   - Work culture
   - Benefits

---

### Services Pages

**Sections Included:**
1. **Services Hero**
   - Services headline
   - Overview text

2. **Service Cards Grid**
   - Individual services
   - Icons and descriptions
   - Hover animations

3. **Service Details**
   - Detailed descriptions
   - Benefits lists
   - Feature highlights

4. **CTA Section**
   - Contact information
   - Inquiry form link

---

### Solutions Pages

**Sections Included:**
1. **Solutions Overview**
   - Main headline
   - Introduction

2. **Case Studies**
   - Project showcases
   - Results and metrics
   - Client testimonials

3. **Industry Solutions**
   - Industry-specific offerings
   - Use case examples

4. **Success Stories**
   - Client testimonials
   - Project results

---

### Blog Pages

**Sections Included:**
1. **Blog Header**
   - Page title
   - Search functionality

2. **Blog Grid**
   - Article cards
   - Featured images
   - Excerpts
   - Read more links

3. **Categories**
   - Blog categories
   - Filter options

4. **Pagination**
   - Previous/Next navigation

---

### Contact Pages

**Sections Included:**
1. **Contact Hero**
   - Headline
   - Contact encouragement

2. **Contact Form**
   - Name field
   - Email field
   - Message textarea
   - Submit button

3. **Contact Information**
   - Email address
   - Phone number
   - Office address

4. **Map Section** (optional)
   - Location map
   - Directions

---

## 🧩 Components

### Header Component

**Location:** `src/components/layout/Header.tsx`

**Features:**
- Fixed position (sticky on scroll)
- Variant auto-detection
- Dropdown menus
- Language selector
- Theme toggle
- Mobile hamburger menu
- Responsive design

**Customizable:**
- Logo
- Navigation links
- Colors (through variants)
- Menu structure

---

### Footer Component

**Location:** `src/components/layout/Footer.tsx`

**Features:**
- Variant auto-detection
- Multiple columns (6-column grid)
- Contact information
- Social media links
- Copyright text
- Responsive layout

**Sections:**
1. Brand column (logo + contact)
2. Company links
3. Services links
4. Resources links
5. Legal links
6. Social links

---

### Theme Context

**Location:** `src/contexts/ThemeContext.tsx`

**Provides:**
- Current language state
- Language switching function
- Current theme (light/dark)
- Theme toggle function
- Translation object
- Persistent storage

**Usage in Components:**
```typescript
import { useTheme } from '@/contexts/ThemeContext';

function MyComponent() {
  const { theme, toggleTheme, language, setLanguage, t } = useTheme();
  
  return (
    <div>
      <h1>{t.nav.home}</h1>
      <button onClick={toggleTheme}>
        {theme === 'light' ? 'Dark' : 'Light'}
      </button>
    </div>
  );
}
```

---

## ✅ Best Practices

### Choosing a Variant

**For Your Website:**
1. Evaluate your brand identity
2. Consider your target audience
3. Match industry expectations
4. Test with your team/clients

**Client Presentations:**
- Show all 4 variants
- Let them choose their preference
- Explain each variant's benefits
- Demonstrate variant switching

### SEO Considerations

**All Variants:**
- Include proper meta tags
- Use semantic HTML
- Optimize images
- Add alt text
- Use heading hierarchy

**Recommended:**
- Choose one primary variant for production
- Use canonical URLs
- Implement proper redirects
- Configure robots.txt

### Performance

**Best Practices:**
- Use Next.js Image component
- Optimize images before upload
- Lazy load below-fold content
- Minimize custom CSS
- Use Tailwind's purge feature

### Maintenance

**Regular Tasks:**
- Update dependencies monthly
- Test all variants after updates
- Check responsive breakpoints
- Validate links
- Update content regularly

---

## 🎯 Use Cases

### Use Case 1: Choose One Variant

**Scenario:** You want one consistent design

**Steps:**
1. Evaluate all 4 variants
2. Choose the best fit for your brand
3. Use that variant for all pages
4. Update navigation links to remove variants
5. Remove unused variant pages (optional)

---

### Use Case 2: Showcase Multiple Styles

**Scenario:** Show design flexibility to clients

**Steps:**
1. Keep all variants active
2. Promote variant navigation
3. Let users/clients explore
4. Gather feedback on preferences

---

### Use Case 3: Department-Specific Variants

**Scenario:** Different departments need different styles

**Steps:**
1. Assign variants to departments
2. Create custom navigation
3. Use Modern for general pages
4. Use Corporate for enterprise section
5. Use Creative for marketing section

---

## 📱 Responsive Design

### Breakpoints

TechVoid uses Tailwind CSS responsive breakpoints:

| Breakpoint | Screen Size | Usage |
|------------|-------------|-------|
| `sm:` | ≥640px | Small tablets portrait |
| `md:` | ≥768px | Tablets landscape |
| `lg:` | ≥1024px | Small laptops |
| `xl:` | ≥1280px | Desktops |
| `2xl:` | ≥1536px | Large screens |

### Testing Responsive Design

**Browser DevTools:**
1. Open DevTools (F12)
2. Click device toolbar icon
3. Test various screen sizes
4. Check touch interactions

**Recommended Sizes to Test:**
- 375px - Mobile (iPhone SE)
- 768px - Tablet (iPad)
- 1024px - Small laptop
- 1920px - Desktop

---

## 🔧 Advanced Features

### Animations

**Framer Motion:**
- Page transitions
- Hover effects
- Scroll animations
- Element entrances

**Customizing Animations:**
- Edit motion.div properties
- Adjust timing and duration
- Modify animation variants

### Forms

**Contact Forms:**
- Client-side validation
- Responsive layout
- Error handling
- Success messages

**Customization:**
- Add form fields
- Integrate backend
- Add reCAPTCHA
- Email notifications

---

## 📞 Support & Help

### Common Questions

**Q: Can I mix variants on one page?**
A: Not recommended. Each page should use one consistent variant.

**Q: Can I add more languages?**
A: Yes! See [Customization Guide](./CUSTOMIZATION_GUIDE.md) for instructions.

**Q: How do I add new pages?**
A: Create new folders in `src/app/` following the same structure as existing pages.

**Q: Can I modify the variants?**
A: Yes! All variant styles are in Tailwind classes and can be customized.

---

## 🎓 Learning Resources

### Recommended Reading

1. **Next.js Documentation**
   - [nextjs.org/docs](https://nextjs.org/docs)
   - Learn App Router
   - Server/Client Components

2. **Tailwind CSS**
   - [tailwindcss.com/docs](https://tailwindcss.com/docs)
   - Utility classes
   - Responsive design

3. **Framer Motion**
   - [framer.com/motion](https://www.framer.com/motion/)
   - Animation variants
   - Gestures

4. **TypeScript**
   - [typescriptlang.org](https://www.typescriptlang.org/)
   - Type safety
   - Better DX

---

## ✅ Quick Reference

### URLs Cheat Sheet

```
Modern Variant (Default):
/ /about /services /solutions /blog /contact

Futuristic Variant:
/home-futuristic /about-futuristic /services-futuristic
/solutions-futuristic /blog-futuristic /contact-futuristic

Corporate Variant:
/home-corporate /about-corporate /services-corporate
/solutions-corporate /blog-corporate /contact-corporate

Creative Variant:
/home-creative /about-creative /services-creative
/solutions-creative /blog-creative /contact-creative
```

### Component Import Paths

```typescript
// Layout Components
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

// Context
import { useTheme } from '@/contexts/ThemeContext';

// Next.js
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
```

---

**Next:** [Customization Guide](./CUSTOMIZATION_GUIDE.md) → Learn how to customize TechVoid
