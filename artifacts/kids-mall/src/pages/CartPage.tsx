import { Link } from "wouter";
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/useCart";

const categoryEmoji: Record<string, string> = {
  "teddy-bears": "🧸",
  "baby-girl-clothes": "👗",
  "baby-boy-clothes": "👕",
  "toys": "🎮",
  "baby-essentials": "🍼",
};

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalAmount, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-10 h-10 text-muted-foreground/40" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground text-sm mb-8">
          Looks like you haven't added anything yet. Explore our products and find something your little one will love!
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md"
        >
          Start Shopping <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 pb-16">
      <div className="flex items-center gap-3 mb-6">
        <ShoppingCart className="w-6 h-6 text-primary" />
        <h1 className="text-2xl font-bold text-foreground">
          Your Cart <span className="text-muted-foreground font-normal text-base">({totalItems} items)</span>
        </h1>
      </div>

      <div className="space-y-3 mb-8">
        {items.map((item) => {
          const emoji = categoryEmoji[item.category] ?? "🛍";
          return (
            <div
              key={item.productId}
              className="flex items-center gap-4 bg-white border border-border rounded-2xl p-4 shadow-sm"
            >
              <div className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center flex-shrink-0 overflow-hidden">
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-2xl">{emoji}</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <Link
                  href={`/product/${item.productId}`}
                  className="font-semibold text-sm text-foreground hover:text-primary transition-colors line-clamp-2"
                >
                  {item.name}
                </Link>
                <div className="text-primary font-bold text-sm mt-0.5">Rs. {item.price.toLocaleString()}</div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                  className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-6 text-center font-semibold text-sm">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                  className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
              <div className="text-right flex-shrink-0 min-w-[70px]">
                <div className="font-bold text-sm text-foreground">
                  Rs. {(item.price * item.quantity).toLocaleString()}
                </div>
                <button
                  onClick={() => removeItem(item.productId)}
                  className="mt-1 text-destructive hover:text-destructive/80 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Order Summary */}
      <div className="bg-white border border-border rounded-2xl p-6 shadow-sm">
        <h2 className="font-bold text-foreground mb-4">Order Summary</h2>
        <div className="space-y-2 mb-4 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>Subtotal ({totalItems} items)</span>
            <span>Rs. {totalAmount.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Delivery</span>
            <span className="text-green-600 font-medium">Arranged separately</span>
          </div>
        </div>
        <div className="border-t border-border pt-3 flex justify-between font-bold text-foreground mb-6">
          <span>Total</span>
          <span className="text-primary text-lg">Rs. {totalAmount.toLocaleString()}</span>
        </div>
        <Link
          href="/checkout"
          className="block w-full text-center bg-primary text-white px-6 py-3.5 rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md"
        >
          Proceed to Checkout
        </Link>
        <Link
          href="/shop"
          className="block w-full text-center mt-3 text-muted-foreground text-sm hover:text-foreground transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
