import { useState } from "react";
import { Link } from "wouter";
import { Plus, Edit, Trash2, X, Loader2, ArrowLeft, Star } from "lucide-react";
import {
  useListProducts,
  useCreateProduct,
  useUpdateProduct,
  useDeleteProduct,
  getListProductsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";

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

const CATEGORIES = [
  { id: "teddy-bears", name: "Teddy Bears" },
  { id: "baby-girl-clothes", name: "Baby Girl Clothes" },
  { id: "baby-boy-clothes", name: "Baby Boy Clothes" },
  { id: "toys", name: "Toys" },
  { id: "baby-essentials", name: "Baby Essentials" },
];

const emptyForm = {
  name: "",
  description: "",
  price: "",
  imageUrl: "",
  category: "teddy-bears",
  stock: "10",
  featured: false,
};

export default function AdminProducts() {
  const qc = useQueryClient();
  const { data: products, isLoading } = useListProducts();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();

  const [modal, setModal] = useState<"create" | "edit" | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const openCreate = () => {
    setForm(emptyForm);
    setEditingProduct(null);
    setErrors({});
    setModal("create");
  };

  const openEdit = (p: Product) => {
    setForm({
      name: p.name,
      description: p.description,
      price: String(p.price),
      imageUrl: p.imageUrl ?? "",
      category: p.category,
      stock: String(p.stock),
      featured: p.featured,
    });
    setEditingProduct(p);
    setErrors({});
    setModal("edit");
  };

  const closeModal = () => {
    setModal(null);
    setEditingProduct(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: "" }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors["name"] = "Name is required";
    if (!form.description.trim()) newErrors["description"] = "Description is required";
    if (!form.price || isNaN(Number(form.price))) newErrors["price"] = "Valid price is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: getListProductsQueryKey() });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const data = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      imageUrl: form.imageUrl || null,
      category: form.category,
      stock: Number(form.stock),
      featured: form.featured,
    };

    try {
      if (modal === "create") {
        await createProduct.mutateAsync({ data });
      } else if (modal === "edit" && editingProduct) {
        await updateProduct.mutateAsync({ id: editingProduct.id, data });
      }
      invalidate();
      closeModal();
    } catch {
      setErrors({ submit: "Failed to save product. Please try again." });
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    await deleteProduct.mutateAsync({ id });
    invalidate();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 pb-16">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin" className="text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-foreground">Manage Products</h1>
          <p className="text-sm text-muted-foreground">{products?.length ?? 0} products total</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-32 bg-muted rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-sm">
          {(products ?? []).length === 0 ? (
            <div className="text-center py-16 text-muted-foreground text-sm">
              <p className="mb-3">No products yet.</p>
              <button onClick={openCreate} className="text-primary font-semibold hover:underline">Add your first product</button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left px-4 py-3 font-semibold text-foreground/70 text-xs">Product</th>
                    <th className="text-left px-4 py-3 font-semibold text-foreground/70 text-xs hidden sm:table-cell">Category</th>
                    <th className="text-left px-4 py-3 font-semibold text-foreground/70 text-xs">Price</th>
                    <th className="text-left px-4 py-3 font-semibold text-foreground/70 text-xs hidden md:table-cell">Stock</th>
                    <th className="text-right px-4 py-3 font-semibold text-foreground/70 text-xs">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(products ?? []).map((product, idx) => (
                    <tr
                      key={product.id}
                      className={`${idx < (products ?? []).length - 1 ? "border-b border-border" : ""} hover:bg-muted/30 transition-colors`}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {product.featured && <Star className="w-3.5 h-3.5 text-primary fill-primary flex-shrink-0" />}
                          <span className="font-medium text-foreground line-clamp-1">{product.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell text-muted-foreground">{product.category}</td>
                      <td className="px-4 py-3 font-semibold text-primary">Rs. {product.price.toLocaleString()}</td>
                      <td className="px-4 py-3 hidden md:table-cell text-muted-foreground">{product.stock}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => openEdit(product)}
                            className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h2 className="font-bold text-foreground">{modal === "create" ? "Add New Product" : "Edit Product"}</h2>
              <button onClick={closeModal} className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              {[
                { name: "name", label: "Product Name", type: "text", required: true },
                { name: "price", label: "Price (Rs.)", type: "number", required: true },
                { name: "stock", label: "Stock Quantity", type: "number", required: false },
                { name: "imageUrl", label: "Image URL (optional)", type: "url", required: false },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    {field.label} {field.required && <span className="text-destructive">*</span>}
                  </label>
                  <input
                    type={field.type}
                    name={field.name}
                    value={form[field.name as keyof typeof form] as string}
                    onChange={handleChange}
                    className={`w-full px-3 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${
                      errors[field.name] ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors[field.name] && <p className="text-destructive text-xs mt-1">{errors[field.name]}</p>}
                </div>
              ))}

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Category <span className="text-destructive">*</span></label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Description <span className="text-destructive">*</span></label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={3}
                  className={`w-full px-3 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none ${
                    errors["description"] ? "border-destructive" : "border-border"
                  }`}
                />
                {errors["description"] && <p className="text-destructive text-xs mt-1">{errors["description"]}</p>}
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="featured"
                  checked={form.featured as boolean}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-border text-primary"
                />
                <span className="text-sm text-foreground">Featured product (shown on homepage)</span>
              </label>

              {errors["submit"] && (
                <p className="text-destructive text-xs bg-destructive/10 border border-destructive/20 rounded-xl px-3 py-2">
                  {errors["submit"]}
                </p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 px-4 py-2.5 rounded-full border border-border text-sm font-semibold hover:bg-muted transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createProduct.isPending || updateProduct.isPending}
                  className="flex-1 flex items-center justify-center gap-2 bg-primary text-white px-4 py-2.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  {(createProduct.isPending || updateProduct.isPending) ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</>
                  ) : (
                    modal === "create" ? "Add Product" : "Save Changes"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
