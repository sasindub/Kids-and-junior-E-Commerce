import { useState } from "react";
import { Link, useLocation } from "wouter";
import { CheckCircle, ArrowLeft, ShoppingBag, Loader2 } from "lucide-react";
import { useCreateOrder } from "@workspace/api-client-react";
import { useCart } from "@/hooks/useCart";

export default function CheckoutPage() {
  const { items, totalAmount, clearCart } = useCart();
  const [, navigate] = useLocation();
  const createOrder = useCreateOrder();
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);

  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    customerAddress: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.customerName.trim()) newErrors["customerName"] = "Name is required";
    if (!form.customerPhone.trim()) newErrors["customerPhone"] = "Phone number is required";
    if (!form.customerAddress.trim()) newErrors["customerAddress"] = "Address is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (items.length === 0) return;

    try {
      const result = await createOrder.mutateAsync({
        data: {
          customerName: form.customerName,
          customerPhone: form.customerPhone,
          customerEmail: form.customerEmail || null,
          customerAddress: form.customerAddress,
          notes: form.notes || null,
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        },
      });
      setOrderId(result.id);
      setSuccess(true);
      clearCart();
    } catch {
      setErrors({ submit: "Failed to place order. Please try again." });
    }
  };

  if (items.length === 0 && !success) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-10 h-10 text-muted-foreground/40" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground text-sm mb-8">Add items to your cart before checking out.</p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Order Placed!</h2>
        <p className="text-muted-foreground text-sm mb-2">
          Thank you! Your order #{orderId} has been received.
        </p>
        <p className="text-muted-foreground text-sm mb-8">
          We will contact you at <strong>{form.customerPhone}</strong> to confirm delivery details.
        </p>
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 text-sm text-foreground mb-8">
          <p className="font-semibold mb-1">Kids & Junior Mall</p>
          <p className="text-muted-foreground">Mawanella, Sri Lanka</p>
          <p className="text-muted-foreground">Phone: 074 325 7848</p>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 pb-16">
      <Link
        href="/cart"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Cart
      </Link>

      <h1 className="text-2xl font-bold text-foreground mb-6">Checkout</h1>

      <div className="grid sm:grid-cols-5 gap-6">
        {/* Form */}
        <form onSubmit={handleSubmit} className="sm:col-span-3 space-y-4">
          <div className="bg-white border border-border rounded-2xl p-5 shadow-sm space-y-4">
            <h2 className="font-bold text-foreground text-base">Your Details</h2>

            {[
              { name: "customerName", label: "Full Name", type: "text", placeholder: "Eg: Kasun Perera", required: true },
              { name: "customerPhone", label: "Phone Number", type: "tel", placeholder: "Eg: 074 325 7848", required: true },
              { name: "customerEmail", label: "Email (optional)", type: "email", placeholder: "Eg: you@email.com", required: false },
              { name: "customerAddress", label: "Delivery Address", type: "text", placeholder: "Your full address", required: true },
            ].map((field) => (
              <div key={field.name}>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  {field.label} {field.required && <span className="text-destructive">*</span>}
                </label>
                <input
                  type={field.type}
                  name={field.name}
                  value={form[field.name as keyof typeof form]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className={`w-full px-3 py-2.5 border rounded-xl text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors ${
                    errors[field.name] ? "border-destructive" : "border-border"
                  }`}
                />
                {errors[field.name] && (
                  <p className="text-destructive text-xs mt-1">{errors[field.name]}</p>
                )}
              </div>
            ))}

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Additional Notes (optional)</label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                placeholder="Any special instructions or notes for your order..."
                rows={3}
                className="w-full px-3 py-2.5 border border-border rounded-xl text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
              />
            </div>
          </div>

          {errors["submit"] && (
            <p className="text-destructive text-sm bg-destructive/10 border border-destructive/20 rounded-xl px-4 py-3">
              {errors["submit"]}
            </p>
          )}

          <button
            type="submit"
            disabled={createOrder.isPending}
            className="w-full flex items-center justify-center gap-2 bg-primary text-white px-6 py-3.5 rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md disabled:opacity-50"
          >
            {createOrder.isPending ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Placing Order...</>
            ) : (
              "Place Order"
            )}
          </button>
          <p className="text-xs text-muted-foreground text-center">
            No payment required. We will contact you to confirm your order.
          </p>
        </form>

        {/* Order Summary */}
        <div className="sm:col-span-2">
          <div className="bg-white border border-border rounded-2xl p-5 shadow-sm sticky top-20">
            <h2 className="font-bold text-foreground text-base mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div key={item.productId} className="flex justify-between text-sm">
                  <span className="text-foreground/80 flex-1 line-clamp-1">{item.name} x{item.quantity}</span>
                  <span className="font-semibold ml-2">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-3 flex justify-between font-bold text-foreground">
              <span>Total</span>
              <span className="text-primary">Rs. {totalAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
