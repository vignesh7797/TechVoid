import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services - Corporate | TechVoid',
  description: 'Explore TechVoid\'s comprehensive suite of IT services and technology solutions designed to drive innovation.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
