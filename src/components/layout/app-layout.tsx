'use client';

import type { FC, PropsWithChildren } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Home, Sparkles, Star, Layers, Settings, LogIn } from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { useUser } from '@/components/auth/auth-provider';
import { UserNav } from './user-nav';

const navItems = [
  { href: '/', label: 'Painel', icon: Home, protected: false },
  { href: '/birth-chart', label: 'Mapa Astral', icon: Star, protected: true },
  { href: '/tarot', label: 'Leitura de Tarô', icon: Layers, protected: true },
  { href: '/library', label: 'Biblioteca Mística', icon: BookOpen, protected: false },
];

export const AppLayout: FC<PropsWithChildren> = ({ children }) => {
  const pathname = usePathname();
  const { user, isLoading } = useUser();

  const filteredNavItems = navItems.filter(item => !item.protected || (item.protected && user));

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="shrink-0" asChild>
              <Link href="/">
                <Sparkles className="text-primary" />
              </Link>
            </Button>
            <h1 className="font-headline text-2xl font-bold text-primary">AstroSer</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {filteredNavItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label }}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter className='flex flex-col gap-2'>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/settings'} tooltip={{children: 'Configurações'}}>
                        <Link href="/settings">
                            <Settings />
                            <span>Configurações</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
            <div className='p-2 flex justify-center group-data-[collapsible=icon]:hidden'>
              <UserNav />
            </div>
            <div className='hidden p-2 justify-center group-data-[collapsible=icon]:flex'>
              <UserNav />
            </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:hidden">
            <div className="flex items-center gap-2">
                <SidebarTrigger />
                <h1 className="font-headline text-xl font-bold text-primary">AstroSer</h1>
            </div>
            <UserNav />
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
};
