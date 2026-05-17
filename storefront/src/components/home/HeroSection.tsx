import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1615486511484-92e172a2f8d8?q=80&w=2500&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-elixir-black/80 via-elixir-black/50 to-transparent"></div>
      </div>

      {/* Content Content on Left Side */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-8 md:px-16">
        <div className="max-w-2xl flex flex-col space-y-6">
          <span className="text-elixir-gold font-sans tracking-[0.2em] text-sm font-semibold uppercase">
            Signature Collection
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-[80px] font-cormorant leading-[1.05] font-semibold text-elixir-cream drop-shadow-lg">
            Essence of<br />True Luxury.
          </h1>
          <p className="text-lg md:text-xl text-elixir-cream/80 max-w-lg leading-relaxed">
            Discover a collection of timeless fragrances tailored to elevate your presence and leave a lasting impression.
          </p>
          
          <div className="pt-4">
            <Link 
              href="/products" 
              className="inline-flex items-center space-x-2 bg-elixir-gold text-elixir-black px-10 py-4 rounded-xl font-medium hover:bg-elixir-gold-hover hover:scale-[1.02] transition-all"
            >
              <span>Shop Now</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
