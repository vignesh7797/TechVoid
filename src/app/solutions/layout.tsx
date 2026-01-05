import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Solutions & Case Studies - TechVoid',
  description: 'Explore our portfolio of successful IT projects and digital transformation solutions.',
};

export default function SolutionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
