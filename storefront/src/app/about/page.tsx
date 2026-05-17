import { Sparkles, Heart, Droplets, Leaf } from "lucide-react";
import { ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="w-full max-w-[1400px] mx-auto px-8 md:px-16 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column - Text Content */}
        <div className="flex flex-col">
          <span className="text-elixir-gold font-sans tracking-[0.2em] text-sm font-semibold uppercase block mb-4">About Élixir</span>
          <h1 className="text-5xl md:text-6xl font-cormorant font-semibold text-elixir-black leading-[1.1] mb-8">
            The Art of Perfumery.<br />The Essence of Luxury.
          </h1>
          <p className="text-lg text-elixir-text-body leading-relaxed mb-12">
            At Élixir Parfums, we believe a fragrance is more than just a scent — it's an expression of who you are. Each bottle is a masterpiece, blending the finest ingredients with expert craftsmanship to create timeless elegance.
          </p>

          <div className="space-y-8 mb-12">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full border border-elixir-gold/30 flex items-center justify-center shrink-0">
                <Sparkles size={20} className="text-elixir-gold" />
              </div>
              <div>
                <h4 className="font-semibold text-elixir-black mb-1">Premium Ingredients</h4>
                <p className="text-sm text-elixir-text-body">Sourced from the world's finest regions.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full border border-elixir-gold/30 flex items-center justify-center shrink-0">
                <Heart size={20} className="text-elixir-gold" />
              </div>
              <div>
                <h4 className="font-semibold text-elixir-black mb-1">Expert Craftsmanship</h4>
                <p className="text-sm text-elixir-text-body">Blended by master perfumers.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full border border-elixir-gold/30 flex items-center justify-center shrink-0">
                <Leaf size={20} className="text-elixir-gold" />
              </div>
              <div>
                <h4 className="font-semibold text-elixir-black mb-1">Sustainable Luxury</h4>
                <p className="text-sm text-elixir-text-body">We care for people and the planet.</p>
              </div>
            </div>
          </div>

          <button className="bg-elixir-gold text-elixir-black px-8 py-4 rounded-xl font-medium hover:bg-elixir-gold-hover transition-colors self-start flex items-center space-x-2">
            <span>Our Story</span>
            <ArrowRight size={18} />
          </button>
        </div>

        {/* Right Column - Image Grid */}
        <div className="grid grid-cols-2 gap-4 h-[600px] md:h-[700px]">
          <div className="col-span-2 row-span-2 rounded-[24px] overflow-hidden luxury-shadow relative">
            <img src="https://images.unsplash.com/photo-1615486511484-92e172a2f8d8?q=80&w=1000&auto=format&fit=crop" alt="Perfume Crafting" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <div className="rounded-[24px] overflow-hidden luxury-shadow relative aspect-square">
            <img src="https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=500&auto=format&fit=crop" alt="Ingredients" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <div className="rounded-[24px] overflow-hidden luxury-shadow relative aspect-square">
            <img src="https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=500&auto=format&fit=crop" alt="Perfume Bottle" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
      </div>
      
      {/* Footer Stat Strip */}
      <div className="mt-24 bg-elixir-black rounded-3xl p-8 md:p-12 text-elixir-cream grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-elixir-cream/10">
        <div className="flex flex-col items-center justify-center text-center px-4">
          <h3 className="text-4xl font-cormorant text-elixir-gold mb-2">10+</h3>
          <p className="text-xs uppercase tracking-widest text-elixir-cream/70">Years of Excellence</p>
        </div>
        <div className="flex flex-col items-center justify-center text-center px-4">
          <h3 className="text-4xl font-cormorant text-elixir-gold mb-2">25+</h3>
          <p className="text-xs uppercase tracking-widest text-elixir-cream/70">Premium Ingredients</p>
        </div>
        <div className="flex flex-col items-center justify-center text-center px-4">
          <h3 className="text-4xl font-cormorant text-elixir-gold mb-2">50K+</h3>
          <p className="text-xs uppercase tracking-widest text-elixir-cream/70">Happy Customers</p>
        </div>
        <div className="flex flex-col items-center justify-center text-center px-4">
          <h3 className="text-4xl font-cormorant text-elixir-gold mb-2">30+</h3>
          <p className="text-xs uppercase tracking-widest text-elixir-cream/70">Countries Worldwide</p>
        </div>
      </div>
    </div>
  );
}
