'use client';

import Header from '@/components/header';
import { isProtectedPathname } from '@/lib/routes/protected-routes';
import { usePathname } from 'next/navigation';

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isProtectedRoute = pathname ? isProtectedPathname(pathname) : false;

  return (
    <>
      {!isProtectedRoute && <Header />}
      {children}
    </>
  );
} 