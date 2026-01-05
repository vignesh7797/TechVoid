import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Solutions & Portfolio - Corporate | TechVoid',
  description: 'Professional case studies and enterprise solutions',
};

export default function SolutionsCorporateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
