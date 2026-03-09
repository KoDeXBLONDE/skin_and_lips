
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingCart, User, Search } from 'lucide-react';
import { useCart } from './CartProvider';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { SidebarTrigger } from './ui/sidebar';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setIsScrolled(currentScrollY > 50);

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setWalletAddress(accounts[0]);
      } catch (error) {
        console.error("User denied account access", error);
      }
    } else {
      alert("MetaMask is not installed!");
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-40 transition-all duration-500",
        isVisible ? "translate-y-0" : "-translate-y-full",
        isScrolled ? "bg-black/80 backdrop-blur-2xl border-b border-white/5 py-3" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <SidebarTrigger className="text-foreground/60 hover:text-primary transition-colors" />
          
          {/* Desktop Navigation Links - Partially hidden as they are in Sidebar now, but kept for luxury feel if needed */}
          <nav className="hidden lg:flex items-center space-x-8 ml-8">
            <Link href="/shop" className="text-[10px] aura-heading hover:text-primary transition-colors duration-300">BOUTIQUE</Link>
          </nav>
        </div>

        {/* Logo - Centered */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <h1 className="text-xl md:text-2xl font-headline tracking-tighter gold-gradient whitespace-nowrap">SKIN & LiPS</h1>
        </Link>

        {/* Right Actions */}
        <div className="flex items-center space-x-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={connectWallet}
            className="hidden xl:flex text-[9px] aura-heading border border-primary/20 hover:border-primary/50 text-primary h-8"
          >
            {walletAddress ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}` : "CONNECT WALLET"}
          </Button>

          <Link href="/account" className="text-foreground/60 hover:text-primary transition-colors">
            <User className="w-5 h-5" />
          </Link>

          <Link href="/cart" className="relative text-foreground/60 hover:text-primary transition-colors">
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
