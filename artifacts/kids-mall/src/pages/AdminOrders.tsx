import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, ChevronDown, Package, Phone, MapPin, Mail } from "lucide-react";
import { useListOrders, useUpdateOrderStatus, getListOrdersQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";

const statusOptions = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-blue-100 text-blue-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

export default function AdminOrders() {
  const qc = useQueryClient();
  const [filterStatus, setFilterStatus] = useState("");
  const { data: orders, isLoading } = useListOrders(
    filterStatus ? { status: filterStatus } : undefined
  );
  const updateStatus = useUpdateOrderStatus();
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null);

  const handleStatusChange = async (orderId: number, status: string) => {
    await updateStatus.mutateAsync({ id: orderId, data: { status } });
    qc.invalidateQueries({ queryKey: getListOrdersQueryKey() });
  };

  const sortedOrders = [...(orders ?? [])].reverse();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pb-16">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin" className="text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-foreground">Manage Orders</h1>
          <p className="text-sm text-muted-foreground">{orders?.length ?? 0} orders</p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setFilterStatus("")}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
            !filterStatus ? "bg-primary text-white border-primary" : "bg-white border-border text-foreground/70 hover:bg-muted"
          }`}
        >
          All Orders
        </button>
        {statusOptions.map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors capitalize ${
              filterStatus === status
                ? "bg-primary text-white border-primary"
                : "bg-white border-border text-foreground/70 hover:bg-muted"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => <div key={i} className="h-20 bg-muted rounded-2xl animate-pulse" />)}
        </div>
      ) : sortedOrders.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground text-sm">
          No orders {filterStatus ? `with status "${filterStatus}"` : "yet"}.
        </div>
      ) : (
        <div className="space-y-3">
          {sortedOrders.map((order) => (
            <div key={order.id} className="bg-white border border-border rounded-2xl shadow-sm overflow-hidden">
              <div
                className="flex items-center gap-4 px-5 py-4 cursor-pointer hover:bg-muted/30 transition-colors"
                onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-sm text-foreground">Order #{order.id}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[order.status] ?? "bg-muted text-muted-foreground"}`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {order.customerName} · {order.items.length} item{order.items.length !== 1 ? "s" : ""}
                    {" · "}{new Date(order.createdAt).toLocaleDateString("en-GB")}
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="font-bold text-sm text-primary">Rs. {order.totalAmount.toLocaleString()}</div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform ${expandedOrder === order.id ? "rotate-180" : ""}`}
                />
              </div>

              {expandedOrder === order.id && (
                <div className="border-t border-border px-5 py-4 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-foreground">
                        <Phone className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                        <a href={`tel:${order.customerPhone}`} className="hover:text-primary transition-colors">{order.customerPhone}</a>
                      </div>
                      {order.customerEmail && (
                        <div className="flex items-center gap-2 text-foreground">
                          <Mail className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                          <span className="break-all">{order.customerEmail}</span>
                        </div>
                      )}
                      <div className="flex items-start gap-2 text-foreground">
                        <MapPin className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0 mt-0.5" />
                        <span>{order.customerAddress}</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-foreground/70 mb-2 flex items-center gap-1">
                        <Package className="w-3.5 h-3.5" /> Items Ordered
                      </div>
                      <div className="space-y-1">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex justify-between text-xs">
                            <span className="text-foreground">{item.productName} x{item.quantity}</span>
                            <span className="text-muted-foreground">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {order.notes && (
                    <div className="bg-muted rounded-xl px-4 py-2 text-xs text-foreground/70">
                      <span className="font-semibold">Notes: </span>{order.notes}
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <label className="text-xs font-semibold text-foreground/70">Update Status:</label>
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className="flex-1 border border-border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    >
                      {statusOptions.map((s) => (
                        <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
