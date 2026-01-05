import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us - TechVoid',
  description: 'Get in touch with TechVoid for IT solutions, consulting, and digital transformation services.',
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
