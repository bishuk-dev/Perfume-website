import { ShoppingBag } from "lucide-react";

export default function ProductsPage() {
  // Mock data for products
  const products = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    name: ["Oud Noir", "Rosé Éclat", "Citrus Blanc", "Ambre Doré", "Santal Voile", "Néroli Brise", "Jasmin Rêve", "Vanille Sombre"][i],
    notes: ["Woody • Deep", "Floral • Elegant", "Fresh • Clean", "Warm • Spicy", "Woody • Creamy", "Fresh • Floral", "Floral • Sweet", "Sweet • Dark"][i],
    price: `$${(120 + i * 15).toFixed(2)}`,
    image: [
      "https://images.unsplash.com/photo-1590156546946-ce55a12a6a5d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615486511484-92e172a2f8d8?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=800&auto=format&fit=crop",
    ][i]
  }));

  return (
    <div className="w-full max-w-[1400px] mx-auto px-8 md:px-16 py-16 md:py-24">
      {/* Header */}
      <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between border-b border-elixir-black/10 pb-8">
        <div>
          <span className="text-elixir-gold font-sans tracking-[0.2em] text-sm font-semibold uppercase block mb-4">All Perfumes</span>
          <h1 className="text-4xl md:text-5xl font-cormorant font-semibold text-elixir-black">
            The Complete Collection
          </h1>
        </div>
        <div className="mt-8 md:mt-0 flex items-center space-x-4">
          <select className="bg-transparent border border-elixir-black/20 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-elixir-gold">
            <option>Sort by: Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
        {products.map((product) => (
          <div key={product.id} className="group cursor-pointer">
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
