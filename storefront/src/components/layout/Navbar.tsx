"use client";

import Link from "next/link";
import { Search, User, ShoppingBag } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Collections", href: "/collections" },
    { name: "Products", href: "/products" },
    { name: "Best Sellers", href: "/best-sellers" },
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <nav className="h-[90px] bg-elixir-black text-elixir-cream flex items-center px-8 md:px-16 sticky top-0 z-40">
      <div className="w-full max-w-[1400px] mx-auto flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="flex flex-col items-center">
          <span className="font-cinzel text-2xl tracking-widest text-elixir-gold">ÉLIXIR</span>
          <span className="text-[10px] tracking-[0.3em] font-sans text-elixir-cream/70 uppercase">Parfums</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center space-x-10 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name}
                href={link.href} 
                className={cn(
                  "hover:text-elixir-gold transition-colors",
                  isActive && "text-elixir-gold border-b border-elixir-gold pb-1"
                )}
              >
                {link.name}
              </Link>
            )
          })}
        </div>

        {/* Action Icons */}
        <div className="flex items-center space-x-6">
          <button aria-label="Search" className="hover:text-elixir-gold transition-colors">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <button aria-label="Profile" className="hover:text-elixir-gold transition-colors">
            <User size={20} strokeWidth={1.5} />
          </button>
          <button aria-label="Cart" className="hover:text-elixir-gold transition-colors relative">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute -top-2 -right-2 bg-elixir-gold text-elixir-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
