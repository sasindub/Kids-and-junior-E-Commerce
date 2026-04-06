import { Link } from "wouter";
import { ArrowRight, Phone, Mail, MapPin, Star, ShoppingBag, Heart, Shield } from "lucide-react";
import { useGetFeaturedProducts, useListCategories } from "@workspace/api-client-react";
import ProductCard from "@/components/ProductCard";

const categoryColors: Record<string, string> = {
  "teddy-bears": "bg-amber-50 border-amber-200 hover:bg-amber-100",
  "baby-girl-clothes": "bg-pink-50 border-pink-200 hover:bg-pink-100",
  "baby-boy-clothes": "bg-blue-50 border-blue-200 hover:bg-blue-100",
  "toys": "bg-purple-50 border-purple-200 hover:bg-purple-100",
  "baby-essentials": "bg-green-50 border-green-200 hover:bg-green-100",
};

const categoryEmoji: Record<string, string> = {
  "teddy-bears": "🧸",
  "baby-girl-clothes": "👗",
  "baby-boy-clothes": "👕",
  "toys": "🎮",
  "baby-essentials": "🍼",
};

export default function HomePage() {
  const { data: featured, isLoading: loadingFeatured } = useGetFeaturedProducts();
  const { data: categories, isLoading: loadingCategories } = useListCategories();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-pink-50 via-background to-blue-50 py-16 sm:py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none select-none text-8xl flex flex-wrap gap-8 p-8 -rotate-12">
          {["🧸","🎮","👗","🍼","🎀","⭐"].map((e, i) => <span key={i}>{e}</span>)}
        </div>
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            <Star className="w-3.5 h-3.5 fill-primary" />
            Mawanella's Favourite Kids Shop
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-4 leading-tight">
            Welcome to{" "}
            <span className="text-primary">Kids & Junior</span>
            {" "}Mall
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
            Beautiful clothes, fun toys, and everything your little one needs — 
            all in one place. Affordable prices, happy kids.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md"
            >
              Shop Now <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:0743257848"
              className="inline-flex items-center gap-2 bg-white text-foreground px-6 py-3 rounded-full font-semibold text-sm hover:bg-muted transition-colors border border-border shadow-sm"
            >
              <Phone className="w-4 h-4 text-primary" />
              074 325 7848
            </a>
          </div>
        </div>
      </section>

      {/* Why Shop Here */}
      <section className="py-10 px-4 bg-white border-b border-border">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: ShoppingBag, title: "Wide Selection", desc: "Baby clothes, toys, essentials & more for all ages", color: "text-primary" },
            { icon: Heart, title: "Loved by Families", desc: "Trusted by parents across Mawanella and beyond", color: "text-pink-500" },
            { icon: Shield, title: "Safe & Quality", desc: "All products checked for safety and child-friendliness", color: "text-blue-500" },
          ].map((item) => (
            <div key={item.title} className="flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center">
                <item.icon className={`w-6 h-6 ${item.color}`} />
              </div>
              <div>
                <div className="font-bold text-foreground text-sm">{item.title}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Shop by Category</h2>
            <p className="text-muted-foreground text-sm">Find exactly what you're looking for</p>
          </div>

          {loadingCategories ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-28 rounded-2xl bg-muted animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {(categories ?? []).map((cat) => {
                const colorClass = categoryColors[cat.id] ?? "bg-muted border-border hover:bg-muted/80";
                const emoji = categoryEmoji[cat.id] ?? "🛍";
                return (
                  <Link
                    key={cat.id}
                    href={`/shop/${cat.id}`}
                    className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border text-center transition-colors ${colorClass}`}
                  >
                    <span className="text-3xl">{emoji}</span>
                    <div className="text-xs font-semibold text-foreground leading-tight">{cat.name}</div>
                    <div className="text-xs text-muted-foreground">{cat.productCount} items</div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 px-4 bg-gradient-to-b from-background to-pink-50/40">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-1">Featured Products</h2>
              <p className="text-muted-foreground text-sm">Our most popular picks for your little ones</p>
            </div>
            <Link
              href="/shop"
              className="text-sm text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loadingFeatured ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="rounded-2xl bg-muted animate-pulse h-64" />
              ))}
            </div>
          ) : featured && featured.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {featured.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">No featured products yet.</div>
          )}
        </div>
      </section>

      {/* Contact Banner */}
      <section className="py-12 px-4 bg-primary/5 border-t border-primary/10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-foreground mb-3">Visit Us or Get in Touch</h2>
          <p className="text-muted-foreground text-sm mb-6">We're happy to help you find the perfect items for your child!</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center gap-2 text-sm text-foreground">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Mawanella, Sri Lanka</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-foreground">
              <Phone className="w-4 h-4 text-primary" />
              <a href="tel:0743257848" className="hover:text-primary transition-colors font-medium">074 325 7848</a>
            </div>
            <div className="flex items-center gap-2 text-sm text-foreground">
              <Mail className="w-4 h-4 text-primary" />
              <a href="mailto:kidsandjuniormall@gmail.com" className="hover:text-primary transition-colors font-medium">kidsandjuniormall@gmail.com</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
