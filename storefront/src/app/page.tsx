import { Play, Sparkles, Droplets, Heart, Gift, ShoppingBag, ArrowRight } from "lucide-react";
import HeroSection from "@/components/home/HeroSection";

export default function Home() {
  const products = [
    { name: "Oud Noir", notes: "Woody • Deep • Intense", price: "$180.00", image: "https://images.unsplash.com/photo-1590156546946-ce55a12a6a5d?q=80&w=800&auto=format&fit=crop" },
    { name: "Rosé Éclat", notes: "Floral • Elegant • Feminine", price: "$160.00", image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop" },
    { name: "Citrus Blanc", notes: "Fresh • Clean • Uplifting", price: "$150.00", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop" },
    { name: "Ambre Doré", notes: "Warm • Spicy • Sensual", price: "$170.00", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop" }
  ];

  return (
    <div className="flex flex-col w-full">
      <HeroSection />

      {/* Feature Icons Strip */}
      <section className="border-y border-elixir-black/10 py-12 bg-elixir-cream-light/50">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Sparkles, title: "Finest Ingredients", desc: "Sourced from around the world" },
            { icon: Droplets, title: "Long Lasting", desc: "Crafted for all-day confidence" },
            { icon: Heart, title: "Made with Passion", desc: "Blended by experts with care" },
            { icon: Gift, title: "Elegant Packaging", desc: "Designed to be timeless" }
          ].map((feature, idx) => (
            <div key={idx} className="flex items-center space-x-4">
              <feature.icon size={32} strokeWidth={1.5} className="text-elixir-gold-muted shrink-0" />
              <div>
                <h4 className="font-semibold text-elixir-black">{feature.title}</h4>
                <p className="text-sm text-elixir-text-body">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Signature Collection Section */}
      <section className="max-w-[1400px] mx-auto px-8 md:px-16 py-24 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
          <div>
            <span className="text-elixir-gold font-sans tracking-[0.2em] text-sm font-semibold uppercase block mb-4">Our Collections</span>
            <h2 className="text-4xl md:text-5xl font-cormorant font-semibold text-elixir-black">Find Your Signature Scent</h2>
          </div>
          <div className="flex items-center space-x-2">
            <button className="w-10 h-10 rounded-full border border-elixir-black/20 flex items-center justify-center hover:bg-elixir-black hover:text-elixir-cream transition-colors">
              <ArrowRight size={18} className="rotate-180" />
            </button>
            <button className="w-10 h-10 rounded-full border border-elixir-black/20 flex items-center justify-center hover:bg-elixir-black hover:text-elixir-cream transition-colors">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="bg-elixir-cream-light rounded-3xl p-6 aspect-[4/5] relative mb-6 soft-shadow overflow-hidden flex items-center justify-center transition-transform hover:-translate-y-2 duration-300">
                <img src={product.image} alt={product.name} className="w-[80%] h-auto object-contain z-10 relative drop-shadow-2xl" />
                <div className="absolute bottom-6 right-6 z-20">
                  <button className="w-12 h-12 bg-elixir-black text-elixir-cream rounded-full flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-elixir-gold">
                    <ShoppingBag size={20} />
                  </button>
                </div>
              </div>
              <h3 className="text-xl font-cormorant font-semibold text-elixir-text-heading mb-1">{product.name}</h3>
              <p className="text-sm text-elixir-text-body mb-2">{product.notes}</p>
              <p className="font-semibold text-elixir-text-heading">{product.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Luxury Experience Banner */}
      <section className="max-w-[1400px] mx-auto px-8 md:px-16 pb-24 w-full">
        <div className="rounded-[28px] bg-gradient-to-b from-elixir-black to-elixir-dark-brown overflow-hidden flex flex-col md:flex-row relative">
          <div className="p-12 md:p-20 flex-1 z-10 flex flex-col justify-center">
            <span className="text-elixir-gold font-sans tracking-[0.2em] text-xs font-semibold uppercase block mb-4">Exclusive Experience</span>
            <h2 className="text-4xl md:text-5xl font-cormorant font-semibold text-elixir-cream mb-6">Luxury in Every Detail</h2>
            <p className="text-elixir-cream/80 mb-8 max-w-sm leading-relaxed">
              Discover our exclusive gift sets, designed to indulge and impress.
            </p>
            <button className="border border-elixir-cream text-elixir-gold px-8 py-3 rounded-xl font-medium hover:bg-elixir-cream hover:text-elixir-black transition-colors self-start flex items-center space-x-2">
              <span>Shop Gift Sets</span>
              <ArrowRight size={18} />
            </button>
          </div>
          <div className="flex-1 relative min-h-[300px]">
            <img src="https://images.unsplash.com/photo-1615486511484-92e172a2f8d8?q=80&w=1000&auto=format&fit=crop" alt="Gift Set" className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-luminosity" />
            {/* Overlay Gradient for smooth blending */}
            <div className="absolute inset-0 bg-gradient-to-r from-elixir-dark-brown via-transparent to-transparent hidden md:block"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-elixir-dark-brown via-transparent to-transparent md:hidden"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
