import { ReactNode } from 'react';
import { TopNav } from '@/components/navigation/TopNav';
import { SimpleFooter } from '@/components/navigation/Footer';
import { AuthLayout as CenteredAuthLayout } from '@/components/layout/layouts';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)]">
      <TopNav variant="auth" />
      <CenteredAuthLayout className="flex-1 min-h-[calc(100vh-64px-100px)]">
        {children}
      </CenteredAuthLayout>
      <SimpleFooter />
    </div>
  );
}
