import { useState } from "react";
import { useParams } from "wouter";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useListProducts, useListCategories } from "@workspace/api-client-react";
import ProductCard from "@/components/ProductCard";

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

export default function ShopPage() {
  const params = useParams<{ category?: string }>();
  const initialCategory = params.category ?? "";
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");

  const { data: products, isLoading } = useListProducts(
    {
      category: selectedCategory || undefined,
      search: search || undefined,
    },
    {
      query: {
        enabled: true,
      },
    }
  );

  const { data: categories } = useListCategories();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
  };

  const clearFilters = () => {
    setSelectedCategory("");
    setSearch("");
    setSearchInput("");
  };

  const pageTitle = selectedCategory
    ? (categoryLabels[selectedCategory] ?? selectedCategory)
    : "All Products";

  const hasFilters = selectedCategory || search;

  return (
    <div className="min-h-screen pb-16">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-blue-50 via-background to-pink-50 py-10 px-4 border-b border-border">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            {selectedCategory && (
              <span className="text-3xl">{categoryEmoji[selectedCategory] ?? "🛍"}</span>
            )}
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">{pageTitle}</h1>
          </div>
          {selectedCategory && categoryLabels[selectedCategory] && (
            <p className="text-muted-foreground text-sm">
              Browse our collection of {categoryLabels[selectedCategory].toLowerCase()}
            </p>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <form onSubmit={handleSearch} className="flex-1 flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search products..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-border rounded-full text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
              />
            </div>
            <button
              type="submit"
              className="bg-primary text-white px-4 py-2.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              Search
            </button>
          </form>

          {hasFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground border border-border px-3 py-2 rounded-full bg-white hover:bg-muted transition-colors"
            >
              <X className="w-3.5 h-3.5" /> Clear filters
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setSelectedCategory("")}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
              !selectedCategory
                ? "bg-primary text-white border-primary"
                : "bg-white text-foreground/70 border-border hover:bg-muted"
            }`}
          >
            All
          </button>
          {(categories ?? []).map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors border flex items-center gap-1 ${
                selectedCategory === cat.id
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-foreground/70 border-border hover:bg-muted"
              }`}
            >
              <span>{categoryEmoji[cat.id] ?? ""}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Results count */}
        {!isLoading && products && (
          <p className="text-sm text-muted-foreground mb-4">
            {products.length} product{products.length !== 1 ? "s" : ""} found
            {search && <span> for "{search}"</span>}
          </p>
        )}

        {/* Products grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-2xl bg-muted animate-pulse h-64" />
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">
              <SlidersHorizontal className="w-12 h-12 mx-auto text-muted-foreground/40" />
            </div>
            <h3 className="font-bold text-foreground text-lg mb-2">No products found</h3>
            <p className="text-muted-foreground text-sm mb-4">
              {search ? `No results for "${search}". Try a different search term.` : "No products in this category yet."}
            </p>
            <button
              onClick={clearFilters}
              className="text-primary text-sm font-semibold hover:underline"
            >
              View all products
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
