import { Link } from "wouter";
import { ShoppingBag, ShoppingCart, Clock, DollarSign, TrendingUp, ArrowRight } from "lucide-react";
import { useGetStoreSummary, useListOrders } from "@workspace/api-client-react";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-blue-100 text-blue-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

export default function AdminDashboard() {
  const { data: summary, isLoading: loadingSummary } = useGetStoreSummary();
  const { data: orders, isLoading: loadingOrders } = useListOrders();

  const recentOrders = (orders ?? []).slice(-5).reverse();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 pb-16">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-sm text-muted-foreground">Kids & Junior Mall — Mawanella</p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/admin/products"
            className="text-sm bg-primary text-white px-4 py-2 rounded-full font-semibold hover:bg-primary/90 transition-colors"
          >
            Manage Products
          </Link>
          <Link
            href="/admin/orders"
            className="text-sm bg-white text-foreground border border-border px-4 py-2 rounded-full font-semibold hover:bg-muted transition-colors"
          >
            Manage Orders
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Products", value: summary?.totalProducts ?? 0, icon: ShoppingBag, color: "text-blue-500", bg: "bg-blue-50" },
          { label: "Total Orders", value: summary?.totalOrders ?? 0, icon: ShoppingCart, color: "text-purple-500", bg: "bg-purple-50" },
          { label: "Pending Orders", value: summary?.pendingOrders ?? 0, icon: Clock, color: "text-yellow-500", bg: "bg-yellow-50" },
          { label: "Orders This Week", value: summary?.recentOrdersCount ?? 0, icon: TrendingUp, color: "text-green-500", bg: "bg-green-50" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white border border-border rounded-2xl p-4 shadow-sm">
            <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            {loadingSummary ? (
              <div className="h-7 bg-muted rounded animate-pulse mb-1 w-16" />
            ) : (
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            )}
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Revenue */}
      {!loadingSummary && summary && (
        <div className="bg-gradient-to-r from-primary/10 to-pink-50 border border-primary/20 rounded-2xl p-5 mb-8 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
            <DollarSign className="w-6 h-6 text-primary" />
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Total Revenue</div>
            <div className="text-2xl font-bold text-primary">Rs. {summary.totalRevenue.toLocaleString()}</div>
          </div>
        </div>
      )}

      {/* Recent Orders */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-foreground text-base">Recent Orders</h2>
          <Link
            href="/admin/orders"
            className="text-sm text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all"
          >
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loadingOrders ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-muted rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : recentOrders.length > 0 ? (
          <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-sm">
            {recentOrders.map((order, idx) => (
              <div
                key={order.id}
                className={`flex items-center gap-4 px-5 py-4 ${idx < recentOrders.length - 1 ? "border-b border-border" : ""}`}
              >
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm text-foreground">
                    Order #{order.id} — {order.customerName}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {order.items.length} item{order.items.length !== 1 ? "s" : ""} · {order.customerPhone}
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="font-bold text-sm text-foreground">Rs. {order.totalAmount.toLocaleString()}</div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[order.status] ?? "bg-muted text-muted-foreground"}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 text-muted-foreground text-sm">
            No orders yet. Share your shop link to start receiving orders!
          </div>
        )}
      </div>
    </div>
  );
}
