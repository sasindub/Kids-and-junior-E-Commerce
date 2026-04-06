import { Link } from "wouter";
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "@/hooks/useCart";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string | null;
  category: string;
  stock: number;
  featured: boolean;
}

const categoryColors: Record<string, string> = {
  "teddy-bears": "bg-amber-100 text-amber-700",
  "baby-girl-clothes": "bg-pink-100 text-pink-700",
  "baby-boy-clothes": "bg-blue-100 text-blue-700",
  "toys": "bg-purple-100 text-purple-700",
  "baby-essentials": "bg-green-100 text-green-700",
};

const categoryEmojiFallback: Record<string, string> = {
  "teddy-bears": "🧸",
  "baby-girl-clothes": "👗",
  "baby-boy-clothes": "👕",
  "toys": "🎮",
  "baby-essentials": "🍼",
};

const categoryLabels: Record<string, string> = {
  "teddy-bears": "Teddy Bears",
  "baby-girl-clothes": "Baby Girl",
  "baby-boy-clothes": "Baby Boy",
  "toys": "Toys",
  "baby-essentials": "Essentials",
};

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const colorClass = categoryColors[product.category] ?? "bg-muted text-muted-foreground";
  const emoji = categoryEmojiFallback[product.category] ?? "🛍";

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      category: product.category,
    });
  };

  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1">
        <div className="relative aspect-square bg-muted flex items-center justify-center overflow-hidden">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground/50">
              <span className="text-5xl">{emoji}</span>
              <span className="text-xs font-medium">{categoryLabels[product.category] ?? product.category}</span>
            </div>
          )}
          {product.featured && (
            <div className="absolute top-2 left-2 bg-primary text-white text-xs px-2 py-0.5 rounded-full font-semibold flex items-center gap-1">
              <Star className="w-3 h-3 fill-white" /> Featured
            </div>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
              <span className="bg-destructive text-white text-xs px-3 py-1 rounded-full font-semibold">Out of Stock</span>
            </div>
          )}
        </div>
        <div className="p-3">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-semibold text-sm text-foreground line-clamp-2 leading-tight group-hover:text-primary transition-colors">
              {product.name}
            </h3>
          </div>
          <span className={`inline-block text-xs px-2 py-0.5 rounded-full font-medium mb-2 ${colorClass}`}>
            {categoryLabels[product.category] ?? product.category}
          </span>
          <div className="flex items-center justify-between">
            <span className="font-bold text-primary text-base">
              Rs. {product.price.toLocaleString()}
            </span>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex items-center gap-1 bg-primary text-white text-xs px-2.5 py-1.5 rounded-full font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-3 h-3" />
              Add
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
