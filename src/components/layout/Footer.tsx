'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Github, Instagram } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useTheme();
  const pathname = usePathname();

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
      bg: 'bg-secondary-900 dark:bg-black',
      text: 'text-gray-300',
      heading: 'text-white',
      hover: 'hover:text-primary-400',
      icon: 'text-primary-500',
      border: 'border-gray-700 dark:border-gray-800',
    },
    futuristic: {
      bg: 'bg-gray-900 border-t border-primary-500/30',
      text: 'text-gray-300',
      heading: 'text-white',
      hover: 'hover:text-primary-400',
      icon: 'text-primary-400',
      border: 'border-primary-500/20',
    },
    corporate: {
      bg: 'bg-gray-100 dark:bg-gray-900 border-t-2 border-gray-300 dark:border-gray-700',
      text: 'text-gray-600 dark:text-gray-400',
      heading: 'text-gray-900 dark:text-white',
      hover: 'hover:text-primary-600 dark:hover:text-primary-400',
      icon: 'text-primary-600 dark:text-primary-500',
      border: 'border-gray-300 dark:border-gray-700',
    },
    creative: {
      bg: 'bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900 border-t-4 border-gradient-to-r from-purple-400 to-pink-400',
      text: 'text-gray-700 dark:text-gray-300',
      heading: 'text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text font-bold',
      hover: 'hover:text-purple-600 dark:hover:text-purple-400',
      icon: 'text-purple-500 dark:text-purple-400',
      border: 'border-purple-200 dark:border-purple-800',
    },
  };

  const styles = variantStyles[variant];

  const footerLinks = {
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' },
      { name: 'Partners', href: '#' },
    ],
    services: [
      { name: 'IT Consulting', href: '/services' },
      { name: 'Cloud Solutions', href: '/services' },
      { name: 'Cybersecurity', href: '/services' },
      { name: 'Data Analytics', href: '/services' },
    ],
    resources: [
      { name: 'Blog', href: '/blog' },
      { name: 'Case Studies', href: '/solutions' },
      { name: 'Documentation', href: '#' },
      { name: 'Support', href: '/contact' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'Disclaimer', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  return (
    <footer className={styles.bg}>
      {/* Main Footer */}
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4 group">
              <div className={`w-10 h-10 bg-gradient-to-br from-primary-600 to-green-400 ${variant === 'creative' ? 'rounded-2xl' : 'rounded-lg'} flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300`}>
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className={`text-2xl font-bold font-heading ${styles.heading}`}>TechVoid</span>
            </Link>
            <p className={`${styles.text} mb-6 max-w-sm`}>
              Empowering businesses with innovative IT solutions and transforming digital landscapes through cutting-edge technology.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className={`w-5 h-5 ${styles.icon}`} />
                <a href="mailto:info@techvoid.com" className={`${styles.text} ${styles.hover} transition-colors`}>
                  info@techvoid.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className={`w-5 h-5 ${styles.icon}`} />
                <a href="tel:+1234567890" className={`${styles.text} ${styles.hover} transition-colors`}>
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className={`w-5 h-5 ${styles.icon}`} />
                <span className={styles.text}>123 Tech Street, Silicon Valley, CA</span>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className={`${styles.heading} font-semibold mb-4`}>{t.footer.company}</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className={`${styles.text} ${styles.hover} transition-colors`}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={`${styles.heading} font-semibold mb-4`}>{t.footer.services}</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className={`${styles.text} ${styles.hover} transition-colors`}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={`${styles.heading} font-semibold mb-4`}>{t.footer.resources}</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className={`${styles.text} ${styles.hover} transition-colors`}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={`${styles.heading} font-semibold mb-4`}>{t.footer.legal}</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className={`${styles.text} ${styles.hover} transition-colors`}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className={`border-t ${styles.border}`}>
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className={`${styles.text} text-sm`}>
              © {currentYear} TechVoid. {t.footer.allRightsReserved}.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className={`w-10 h-10 ${variant === 'futuristic' ? 'bg-gray-800 hover:bg-primary-600 border border-primary-500/30' : variant === 'corporate' ? 'bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-700 hover:bg-primary-600 hover:border-primary-600 dark:hover:bg-primary-600' : variant === 'creative' ? 'bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 hover:from-purple-200 hover:to-pink-200 dark:hover:from-purple-800/50 dark:hover:to-pink-800/50 border-2 border-purple-300 dark:border-purple-700' : 'bg-gray-800 dark:bg-gray-700 hover:bg-primary-600'} ${variant === 'creative' ? 'rounded-2xl' : 'rounded-full'} flex items-center justify-center transition-colors duration-300 group`}
                  aria-label={social.label}
                >
                  <social.icon className={`w-5 h-5 ${variant === 'creative' ? 'text-purple-600 dark:text-purple-400' : variant === 'corporate' ? 'text-gray-700 dark:text-gray-300 group-hover:text-white' : 'text-white'}`} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
