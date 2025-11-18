'use client';

import { useUser } from '@/components/auth/auth-provider';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, type FC, type PropsWithChildren } from 'react';
import { Skeleton } from '../ui/skeleton';

export const ProtectedRoute: FC<PropsWithChildren> = ({ children }) => {
  const { user, isLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push(`/login?from=${pathname}`);
    }
  }, [isLoading, user, router, pathname]);

  if (isLoading || !user) {
    return (
      <div className="container mx-auto max-w-4xl space-y-8 animate-in fade-in-50 duration-500">
        <header className="space-y-2">
            <Skeleton className="h-12 w-2/3" />
            <Skeleton className="h-6 w-1/3" />
        </header>
        <div className="space-y-4">
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-20 w-full" />
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
