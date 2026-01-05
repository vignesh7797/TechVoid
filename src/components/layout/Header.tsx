'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';
import { languageNames, Language } from '@/lib/translations';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const { theme, language, t, toggleTheme, changeLanguage } = useTheme();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const homeVariants = [
    { name: t.homeVariants.modern, path: '/' },
    { name: t.homeVariants.futuristic, path: '/home-futuristic' },
    { name: t.homeVariants.corporate, path: '/home-corporate' },
    { name: t.homeVariants.creative, path: '/home-creative' },
  ];

  const pageVariants = {
    about: [
      { name: t.homeVariants.modern, path: '/about' },
      { name: t.homeVariants.futuristic, path: '/about-futuristic' },
      { name: t.homeVariants.corporate, path: '/about-corporate' },
      { name: t.homeVariants.creative, path: '/about-creative' },
    ],
    services: [
      { name: t.homeVariants.modern, path: '/services' },
      { name: t.homeVariants.futuristic, path: '/services-futuristic' },
      { name: t.homeVariants.corporate, path: '/services-corporate' },
      { name: t.homeVariants.creative, path: '/services-creative' },
    ],
    solutions: [
      { name: t.homeVariants.modern, path: '/solutions' },
      { name: t.homeVariants.futuristic, path: '/solutions-futuristic' },
      { name: t.homeVariants.corporate, path: '/solutions-corporate' },
      { name: t.homeVariants.creative, path: '/solutions-creative' },
    ],
    blog: [
      { name: t.homeVariants.modern, path: '/blog' },
      { name: t.homeVariants.futuristic, path: '/blog-futuristic' },
      { name: t.homeVariants.corporate, path: '/blog-corporate' },
      { name: t.homeVariants.creative, path: '/blog-creative' },
    ],
    contact: [
      { name: t.homeVariants.modern, path: '/contact' },
      { name: t.homeVariants.futuristic, path: '/contact-futuristic' },
      { name: t.homeVariants.corporate, path: '/contact-corporate' },
      { name: t.homeVariants.creative, path: '/contact-creative' },
    ],
  };

  const navLinks = [
    { name: t.nav.about, basePath: '/about', variants: pageVariants.about },
    { name: t.nav.services, basePath: '/services', variants: pageVariants.services },
    { name: t.nav.solutions, basePath: '/solutions', variants: pageVariants.solutions },
    { name: t.nav.blog, basePath: '/blog', variants: pageVariants.blog },
    { name: t.nav.contact, basePath: '/contact', variants: pageVariants.contact },
  ];

  // Detect current page variant
  const getVariant = () => {
    if (pathname.includes('-futuristic') || pathname === '/home-futuristic') return 'futuristic';
    if (pathname.includes('-corporate') || pathname === '/home-corporate') return 'corporate';
    if (pathname.includes('-creative') || pathname === '/home-creative') return 'creative';
    return 'modern';
  };

  const variant = getVariant();

  // Variant-specific styles
  const variantStyles = {
    modern: {
      base: isScrolled 
        ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg border-b border-gray-200 dark:border-gray-800' 
        : 'bg-transparent',
      text: 'text-gray-700 dark:text-gray-300',
      hover: 'hover:text-primary-600 dark:hover:text-primary-400',
      active: 'text-primary-600 dark:text-primary-400',
      dropdown: 'bg-white dark:bg-gray-800',
      dropdownHover: 'hover:bg-primary-50 dark:hover:bg-gray-700',
      button: 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700',
    },
    futuristic: {
      base: isScrolled
        ? 'bg-gray-900/95 backdrop-blur-xl border-b border-primary-500/50 shadow-[0_0_30px_rgba(22,163,74,0.3)]'
        : 'bg-gray-900/80 backdrop-blur-xl border-b border-primary-500/30',
      text: 'text-gray-100',
      hover: 'hover:text-primary-400',
      active: 'text-primary-400',
      dropdown: 'bg-gray-800/95 backdrop-blur-xl border border-primary-500/30',
      dropdownHover: 'hover:bg-gray-700/80',
      button: 'bg-gray-800 hover:bg-gray-700 border border-primary-500/30',
    },
    corporate: {
      base: isScrolled
        ? 'bg-white dark:bg-gray-900 shadow-lg border-b-2 border-gray-300 dark:border-gray-700'
        : 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800',
      text: 'text-gray-900 dark:text-gray-100',
      hover: 'hover:text-primary-600 dark:hover:text-primary-400',
      active: 'text-primary-600 dark:text-primary-400 font-semibold',
      dropdown: 'bg-white dark:bg-gray-800 shadow-2xl border border-gray-200 dark:border-gray-700',
      dropdownHover: 'hover:bg-gray-100 dark:hover:bg-gray-700',
      button: 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700',
    },
    creative: {
      base: isScrolled
        ? 'bg-white/70 dark:bg-gray-900/70 backdrop-blur-2xl backdrop-saturate-150 shadow-xl border-b-4 border-purple-400/50 dark:border-purple-600/50'
        : 'bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl backdrop-saturate-150 border-b-4 border-purple-300/40 dark:border-purple-700/40',
      text: 'text-gray-900 dark:text-gray-100',
      hover: 'hover:text-purple-600 dark:hover:text-purple-400',
      active: 'text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text font-bold',
      dropdown: 'bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl backdrop-saturate-150 shadow-2xl border-4 border-purple-200/50 dark:border-purple-700/50 rounded-2xl',
      dropdownHover: 'hover:bg-purple-50/80 dark:hover:bg-purple-900/30',
      button: 'bg-gradient-to-r from-purple-100/80 to-pink-100/80 dark:from-purple-900/40 dark:to-pink-900/40 backdrop-blur-md hover:from-purple-200/80 hover:to-pink-200/80',
    },
  };

  const styles = variantStyles[variant];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${styles.base}`}
    >
      <nav className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-green-400 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
              <span className="text-white font-bold text-xl">T</span>
            </div>
            <span className="text-2xl font-bold font-heading gradient-text">TechVoid</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {/* Home Dropdown */}
            <div className="relative group">
              <button className={`px-4 py-2 ${styles.text} ${styles.hover} font-medium transition-colors`}>
                {t.nav.home}
              </button>
              <div className={`absolute top-full left-0 mt-2 w-48 ${styles.dropdown} rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2`}>
                {homeVariants.map((variant) => (
                  <Link
                    key={variant.path}
                    href={variant.path}
                    className={`block px-4 py-3 ${styles.text} ${styles.dropdownHover} transition-colors first:rounded-t-lg last:rounded-b-lg ${
                      pathname === variant.path ? `${styles.dropdownHover} ${styles.active}` : ''
                    }`}
                  >
                    {variant.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Other Nav Links with Dropdowns */}
            {navLinks.map((link) => (
              <div key={link.basePath} className="relative group">
                <button className={`px-4 py-2 ${styles.text} ${styles.hover} font-medium transition-colors ${
                  pathname.startsWith(link.basePath) ? styles.active : ''
                }`}>
                  {link.name}
                </button>
                <div className={`absolute top-full left-0 mt-2 w-48 ${styles.dropdown} rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2`}>
                  {link.variants.map((variant) => (
                    <Link
                      key={variant.path}
                      href={variant.path}
                      className={`block px-4 py-3 ${styles.text} ${styles.dropdownHover} transition-colors first:rounded-t-lg last:rounded-b-lg ${
                        pathname === variant.path ? `${styles.dropdownHover} ${styles.active}` : ''
                      }`}
                    >
                      {variant.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                className={`p-2 rounded-lg ${styles.button} transition-colors`}
                aria-label="Select language"
              >
                <Globe className={`w-5 h-5 ${styles.text}`} />
              </button>
              
              {isLanguageOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-10"
                    onClick={() => setIsLanguageOpen(false)}
                  />
                  <div className={`absolute right-0 top-full mt-2 w-48 ${styles.dropdown} rounded-lg shadow-xl z-20 overflow-hidden`}>
                    {(Object.keys(languageNames) as Language[]).map((lang) => (
                      <button
                        key={lang}
                        onClick={() => {
                          changeLanguage(lang);
                          setIsLanguageOpen(false);
                        }}
                        className={`w-full text-left px-4 py-3 ${styles.dropdownHover} transition-colors ${
                          language === lang ? `${styles.dropdownHover} ${styles.active}` : styles.text
                        }`}
                      >
                        {languageNames[lang]}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg ${styles.button} transition-colors`}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className={`w-5 h-5 ${styles.text}`} />
              ) : (
                <Sun className={`w-5 h-5 ${styles.text}`} />
              )}
            </button>

            {/* CTA Button */}
            <Link href="/contact" className="hidden md:block btn-primary">
              {t.nav.getStarted}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg ${styles.button} transition-colors`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className={`w-6 h-6 ${styles.text}`} />
              ) : (
                <Menu className={`w-6 h-6 ${styles.text}`} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={isMobileMenuOpen ? "open" : "closed"}
          variants={{
            open: { height: "auto", opacity: 1 },
            closed: { height: 0, opacity: 0 }
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="lg:hidden overflow-hidden"
        >
          <div className={`py-4 border-t ${variant === 'futuristic' ? 'border-primary-500/30 bg-gray-900/95' : variant === 'creative' ? 'border-purple-300 dark:border-purple-700 bg-white/95 dark:bg-gray-900/95' : variant === 'corporate' ? 'border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900' : 'border-gray-200 dark:border-gray-700 bg-white/95 dark:bg-gray-900/95'} backdrop-blur-md`}>
            <motion.div
              variants={{
                open: {
                  transition: { staggerChildren: 0.05, delayChildren: 0.1 }
                },
                closed: {
                  transition: { staggerChildren: 0.03, staggerDirection: -1 }
                }
              }}
              className="flex flex-col space-y-2"
            >
              {/* Home Variants */}
              <motion.div
                variants={{
                  open: { x: 0, opacity: 1 },
                  closed: { x: -20, opacity: 0 }
                }}
                className="py-2"
              >
                <p className={`px-4 text-sm font-semibold ${variant === 'futuristic' ? 'text-gray-400' : 'text-gray-500 dark:text-gray-400'} mb-2`}>{t.nav.home}</p>
                {homeVariants.map((variant) => (
                  <Link
                    key={variant.path}
                    href={variant.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-6 py-2 ${styles.text} ${styles.dropdownHover} transition-colors ${
                      pathname === variant.path ? `${styles.dropdownHover} ${styles.active}` : ''
                    }`}
                  >
                    {variant.name}
                  </Link>
                ))}
              </motion.div>

              {/* Other Page Variants */}
              {navLinks.map((link) => (
                <motion.div
                  key={link.basePath}
                  variants={{
                    open: { x: 0, opacity: 1 },
                    closed: { x: -20, opacity: 0 }
                  }}
                  className="py-2"
                >
                  <p className={`px-4 text-sm font-semibold ${variant === 'futuristic' ? 'text-gray-400' : 'text-gray-500 dark:text-gray-400'} mb-2`}>{link.name}</p>
                  {link.variants.map((variant) => (
                    <Link
                      key={variant.path}
                      href={variant.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block px-6 py-2 ${styles.text} ${styles.dropdownHover} transition-colors ${
                        pathname === variant.path ? `${styles.dropdownHover} ${styles.active}` : ''
                      }`}
                    >
                      {variant.name}
                    </Link>
                  ))}
                </motion.div>
              ))}

              <motion.div
                variants={{
                  open: { x: 0, opacity: 1 },
                  closed: { x: -20, opacity: 0 }
                }}
                className="px-4 pt-4"
              >
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="block text-center btn-primary w-full">
                  {t.nav.getStarted}
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </nav>
    </header>
  );
}
