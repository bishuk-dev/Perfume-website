import { ShoppingBag, Star } from "lucide-react";

export default function BestSellersPage() {
  // Mock data for best sellers (subset)
  const products = Array.from({ length: 4 }).map((_, i) => ({
    id: i,
    name: ["Lumière Parfum", "Oud Noir", "Rosé Éclat", "Citrus Blanc"][i],
    notes: ["Signature • Elegant", "Woody • Deep", "Floral • Elegant", "Fresh • Clean"][i],
    price: `$${(150 + i * 10).toFixed(2)}`,
    image: [
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590156546946-ce55a12a6a5d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop",
    ][i]
  }));

  return (
    <div className="w-full max-w-[1400px] mx-auto px-8 md:px-16 py-16 md:py-24">
      {/* Header */}
      <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between border-b border-elixir-black/10 pb-8">
        <div>
          <span className="text-elixir-gold font-sans tracking-[0.2em] text-sm font-semibold uppercase block mb-4 flex items-center gap-2">
            <Star size={16} className="fill-elixir-gold" /> Fan Favorites
          </span>
          <h1 className="text-4xl md:text-5xl font-cormorant font-semibold text-elixir-black">
            Best Sellers
          </h1>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
        {products.map((product) => (
          <div key={product.id} className="group cursor-pointer relative">
            {/* Top Badge */}
            <div className="absolute top-4 left-4 z-30 bg-elixir-black text-elixir-gold text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              Top Rated
            </div>
            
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
    </div>
  );
}
