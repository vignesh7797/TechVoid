import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - Futuristic | TechVoid',
  description: 'Learn about TechVoid\'s mission, vision, and the team behind our innovative technology solutions.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
