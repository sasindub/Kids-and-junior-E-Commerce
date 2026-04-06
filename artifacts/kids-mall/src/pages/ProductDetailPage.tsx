import { useParams, Link } from "wouter";
import { ShoppingCart, ArrowLeft, Package, CheckCircle, Star } from "lucide-react";
import { useGetProduct } from "@workspace/api-client-react";
import { useCart } from "@/hooks/useCart";
import { useState } from "react";

const categoryLabels: Record<string, string> = {
  "teddy-bears": "Teddy Bears",
  "baby-girl-clothes": "Baby Girl Clothes",
  "baby-boy-clothes": "Baby Boy Clothes",
  "toys": "Toys",
  "baby-essentials": "Baby Essentials",
};

const categoryEmoji: Record<string, string> = {
  "teddy-bears": "🧸",
  "baby-girl-clothes": "👗",
  "baby-boy-clothes": "👕",
  "toys": "🎮",
  "baby-essentials": "🍼",
};

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const id = parseInt(params.id ?? "0");
  const { data: product, isLoading, error } = useGetProduct(id, { query: { enabled: !!id } });
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl ?? null,
      category: product.category,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid sm:grid-cols-2 gap-8">
          <div className="aspect-square rounded-2xl bg-muted animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 bg-muted rounded-xl animate-pulse" />
            <div className="h-4 bg-muted rounded-xl animate-pulse w-1/3" />
            <div className="h-6 bg-muted rounded-xl animate-pulse w-1/4" />
            <div className="space-y-2">
              <div className="h-4 bg-muted rounded animate-pulse" />
              <div className="h-4 bg-muted rounded animate-pulse" />
              <div className="h-4 bg-muted rounded animate-pulse w-2/3" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <div className="text-5xl mb-4">😕</div>
        <h2 className="text-xl font-bold text-foreground mb-2">Product not found</h2>
        <p className="text-muted-foreground text-sm mb-6">This product may have been removed or doesn't exist.</p>
        <Link href="/shop" className="text-primary font-semibold hover:underline">
          Back to Shop
        </Link>
      </div>
    );
  }

  const emoji = categoryEmoji[product.category] ?? "🛍";

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 pb-16">
      <Link
        href="/shop"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Shop
      </Link>

      <div className="grid sm:grid-cols-2 gap-8 lg:gap-12">
        {/* Product image */}
        <div className="aspect-square rounded-2xl bg-muted border border-border overflow-hidden flex items-center justify-center relative">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center gap-3 text-muted-foreground/40">
              <span className="text-8xl">{emoji}</span>
              <span className="text-sm font-medium">{categoryLabels[product.category] ?? product.category}</span>
            </div>
          )}
          {product.featured && (
            <div className="absolute top-3 left-3 bg-primary text-white text-xs px-2.5 py-1 rounded-full font-semibold flex items-center gap-1">
              <Star className="w-3 h-3 fill-white" /> Featured
            </div>
          )}
        </div>

        {/* Product info */}
        <div className="flex flex-col">
          <div className="mb-1">
            <Link
              href={`/shop/${product.category}`}
              className="text-xs text-primary font-semibold hover:underline"
            >
              {categoryLabels[product.category] ?? product.category}
            </Link>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 leading-tight">
            {product.name}
          </h1>
          <div className="text-3xl font-bold text-primary mb-4">
            Rs. {product.price.toLocaleString()}
          </div>

          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="flex items-center gap-2 mb-6">
            <Package className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {product.stock > 0 ? (
                <span className="text-green-600 font-medium">{product.stock} in stock</span>
              ) : (
                <span className="text-destructive font-medium">Out of stock</span>
              )}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm transition-all shadow-sm ${
                added
                  ? "bg-green-500 text-white"
                  : "bg-primary text-white hover:bg-primary/90"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {added ? (
                <>
                  <CheckCircle className="w-4 h-4" /> Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" /> Add to Cart
                </>
              )}
            </button>
            <Link
              href="/cart"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-sm border border-border bg-white text-foreground hover:bg-muted transition-colors"
            >
              View Cart
            </Link>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <div className="text-xs text-muted-foreground space-y-1">
              <p>Order by phone or WhatsApp: <a href="tel:0743257848" className="text-primary font-semibold">074 325 7848</a></p>
              <p>Visit us in Mawanella, Sri Lanka</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
