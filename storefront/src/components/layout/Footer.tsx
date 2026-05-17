import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiInstagram, SiFacebook, SiX } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-elixir-black text-elixir-text-footer pt-20 pb-8 px-8 md:px-16 mt-auto">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex flex-col items-start mb-6">
              <span className="font-cinzel text-2xl tracking-widest text-elixir-gold">ÉLIXIR</span>
              <span className="text-[10px] tracking-[0.3em] font-sans text-elixir-cream/70 uppercase">Parfums</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm mb-6">
              Timeless fragrances. Modern luxury. Crafted with passion, worn with confidence.
            </p>
            <div className="flex space-x-4 text-elixir-gold">
              <a href="#" className="hover:text-elixir-gold-hover transition-colors"><SiInstagram size={18} /></a>
              <a href="#" className="hover:text-elixir-gold-hover transition-colors"><SiFacebook size={18} /></a>
              <a href="#" className="hover:text-elixir-gold-hover transition-colors"><SiX size={18} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-elixir-gold font-cinzel tracking-wider mb-6">SHOP</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/all" className="hover:text-white transition-colors">All Perfumes</Link></li>
              <li><Link href="/best" className="hover:text-white transition-colors">Best Sellers</Link></li>
              <li><Link href="/new" className="hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link href="/gifts" className="hover:text-white transition-colors">Gift Sets</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-elixir-gold font-cinzel tracking-wider mb-6">HELP</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/shipping" className="hover:text-white transition-colors">Shipping & Delivery</Link></li>
              <li><Link href="/returns" className="hover:text-white transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
              <li><Link href="/track" className="hover:text-white transition-colors">Track Order</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-elixir-gold font-cinzel tracking-wider mb-6">STAY UPDATED</h4>
            <p className="text-sm mb-4">Subscribe to get the latest news and exclusive offers.</p>
            <div className="flex h-12">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-transparent border border-elixir-text-footer/30 px-4 w-full text-sm outline-none focus:border-elixir-gold transition-colors rounded-l-md"
              />
              <button className="bg-elixir-gold text-elixir-black px-4 flex items-center justify-center hover:bg-elixir-gold-hover transition-colors rounded-r-md">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-elixir-text-footer/20 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© 2026 ÉLIXIR Parfums. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
