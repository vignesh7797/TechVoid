import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog - TechVoid',
  description: 'Expert insights, industry trends, and technical guides from the TechVoid team.',
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
