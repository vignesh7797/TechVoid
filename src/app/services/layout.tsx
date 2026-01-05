import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services - TechVoid',
  description: 'Explore our comprehensive IT services including cloud solutions, cybersecurity, custom development, and more.',
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
