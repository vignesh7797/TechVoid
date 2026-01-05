import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Solutions & Portfolio - Futuristic | TechVoid',
  description: 'Explore our cutting-edge solutions and innovative projects',
};

export default function SolutionsFuturisticLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
