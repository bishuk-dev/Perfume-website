import { ArrowRight } from "lucide-react";

export default function CollectionsPage() {
  const categories = ["All Collections", "Woody", "Floral", "Fresh", "Oriental"];
  const collections = [
    { name: "Lumière Collection", desc: "Warm • Elegant • Timeless", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop" },
    { name: "Noir Collection", desc: "Bold • Intense • Powerful", image: "https://images.unsplash.com/photo-1590156546946-ce55a12a6a5d?q=80&w=800&auto=format&fit=crop" },
    { name: "Éclat Collection", desc: "Soft • Romantic • Feminine", image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800&auto=format&fit=crop" },
    { name: "Citrus Collection", desc: "Fresh • Vibrant • Uplifting", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop" },
  ];

  return (
    <div className="w-full max-w-[1400px] mx-auto px-8 md:px-16 py-16 md:py-24">
      {/* Header */}
      <div className="mb-16">
        <span className="text-elixir-gold font-sans tracking-[0.2em] text-sm font-semibold uppercase block mb-4">Our Collections</span>
        <h1 className="text-5xl md:text-6xl font-cormorant font-semibold text-elixir-black max-w-2xl leading-[1.1]">
          Curated for Every Mood and Moment
        </h1>
        <p className="mt-6 text-elixir-text-body max-w-xl leading-relaxed">
          Discover our exclusive collections, each crafted to evoke emotion, elevate your presence, and leave a lasting impression.
        </p>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center gap-4 mb-12">
        {categories.map((cat, idx) => (
          <button 
            key={idx} 
            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors border ${
              idx === 0 
                ? "bg-elixir-black text-elixir-cream border-elixir-black" 
                : "border-elixir-black/20 text-elixir-text-body hover:border-elixir-black hover:text-elixir-black"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {collections.map((col, idx) => (
          <div key={idx} className="group relative rounded-[24px] overflow-hidden aspect-[3/4] luxury-shadow cursor-pointer">
            <img src={col.image} alt={col.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-elixir-black/90 via-elixir-black/20 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col z-10">
              <h3 className="text-xl font-cormorant font-semibold text-elixir-cream mb-2">{col.name}</h3>
              <p className="text-sm text-elixir-cream/70 mb-4">{col.desc}</p>
              <button className="flex items-center space-x-2 text-elixir-gold font-medium group-hover:text-elixir-cream transition-colors">
                <span>Explore</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
