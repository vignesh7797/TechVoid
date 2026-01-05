import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - TechVoid',
  description: 'Learn about TechVoid, our mission, values, and the team driving innovation in IT solutions.',
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
