import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us - Futuristic | TechVoid',
  description: 'Get in touch with TechVoid. We\'re here to help with your technology needs.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
