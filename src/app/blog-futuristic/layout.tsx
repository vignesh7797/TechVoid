import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog & Insights - Futuristic | TechVoid',
  description: 'Stay updated with the latest technology insights, trends, and innovations from TechVoid.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
