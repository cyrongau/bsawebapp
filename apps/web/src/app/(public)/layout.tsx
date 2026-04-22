import { ReactNode } from 'react';
import { TopNav } from '@/components/navigation/TopNav';
import { FullFooter } from '@/components/navigation/Footer';

const navLinks = [
  { 
    label: 'Courses', 
    href: '/courses',
    children: [
      { label: 'E-Learning Marketplace', href: '/courses/e-learning' },
      { label: 'Live Sessions', href: '/courses/e-learning?view=live' },
      { label: 'Tutor Directory', href: '/academic-pathways' },
    ]
  },
  { label: 'About Us', href: '/about' },
  { label: 'Life at BSA', href: '/life' },
  { label: 'Contact', href: '/contact' },
];

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <TopNav 
        variant="public" 
        links={navLinks} 
        ctaLabel="Apply Now"
        ctaHref="/admissions"
      />
      <main className="flex-1">{children}</main>
      <FullFooter />
    </div>
  );
}
