"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  ShoppingBag, 
  Info, 
  Mail, 
  User, 
  Home,
  Instagram,
  Facebook
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar";
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'ACCUEIL', href: '/', icon: Home },
  { name: 'BOUTIQUE', href: '/shop', icon: ShoppingBag },
  { name: "L'ART DE SKIN & LiPS", href: '/about', icon: Info },
  { name: 'CONTACT', href: '/contact', icon: Mail },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="border-r border-white/5 bg-black/50 backdrop-blur-xl">
      <SidebarHeader className="p-6">
        <Link href="/" className="group">
          <h2 className="text-xl font-headline tracking-tighter gold-gradient">SKIN & LiPS</h2>
          <p className="text-[8px] skin-lips-heading text-foreground/40 mt-1 tracking-[0.2em]">HUILES PRÉCIEUSES</p>
        </Link>
      </SidebarHeader>

      <SidebarContent className="scrollbar-hide">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] skin-lips-heading text-primary/60 px-4 mb-2">MENU PRINCIPAL</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton asChild tooltip={item.name} className="h-12 px-4">
                    <Link 
                      href={item.href}
                      className={cn(
                        "flex items-center gap-4 transition-all duration-300",
                        pathname === item.href ? "text-primary" : "text-foreground/60 hover:text-primary"
                      )}
                    >
                      <item.icon className={cn("w-4 h-4", pathname === item.href ? "text-primary" : "text-foreground/40")} />
                      <span className="text-[10px] skin-lips-heading">{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="text-[10px] skin-lips-heading text-primary/60 px-4 mb-2">COMPTE</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Mon Profil" className="h-12 px-4">
                  <Link 
                    href="/account"
                    className={cn(
                      "flex items-center gap-4",
                      pathname === '/account' ? "text-primary" : "text-foreground/60 hover:text-primary"
                    )}
                  >
                    <User className="w-4 h-4 text-foreground/40" />
                    <span className="text-[10px] skin-lips-heading">PROFIL</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-6 border-t border-white/5">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <Link href="https://instagram.com" target="_blank" className="text-foreground/40 hover:text-primary transition-colors">
              <Instagram className="w-4 h-4" />
            </Link>
            <Link href="https://facebook.com" target="_blank" className="text-foreground/40 hover:text-primary transition-colors">
              <Facebook className="w-4 h-4" />
            </Link>
          </div>
          <p className="text-[8px] skin-lips-heading text-foreground/20 leading-loose">
            © 2024 SKIN & LiPS COSMETICS.<br />TOUS DROITS RÉSERVÉS.
          </p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
