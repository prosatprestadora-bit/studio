'use client';

import { useUser } from '@/firebase';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { Loader2 } from 'lucide-react';

interface AuthGateProps {
  children: ReactNode;
}

const PUBLIC_PATHS = ['/login', '/signup'];

export function AuthGate({ children }: AuthGateProps) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isUserLoading) {
      return; // Aguarde a verificação do usuário terminar
    }

    const isPublicPath = PUBLIC_PATHS.includes(pathname);

    if (user && isPublicPath) {
      // Se o usuário está logado e em uma página pública, redirecione para o painel
      router.replace('/');
    } else if (!user && !isPublicPath) {
      // Se o usuário não está logado e não está em uma página pública, redirecione para o login
      router.replace('/login');
    }
  }, [user, isUserLoading, router, pathname]);

  if (isUserLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  const isPublicPath = PUBLIC_PATHS.includes(pathname);
  if (!user && isPublicPath) {
    // Renderiza as páginas públicas (login/signup) sem o layout do aplicativo
    return <>{children}</>;
  }
  
  if(user && !isPublicPath) {
    // Se o usuário estiver logado e em uma rota protegida, renderize o layout do aplicativo
    return <AppLayout>{children}</AppLayout>;
  }

  // Fallback para casos de transição (ex: usuário deslogando)
  return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
}
