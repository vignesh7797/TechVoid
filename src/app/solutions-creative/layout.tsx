import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Solutions & Portfolio - Creative | TechVoid',
  description: 'Creative portfolio showcasing our innovative projects and designs',
};

export default function SolutionsCreativeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
