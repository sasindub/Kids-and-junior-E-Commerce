import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, ordersTable, productsTable } from "@workspace/db";
import {
  CreateOrderBody,
  ListOrdersQueryParams,
  UpdateOrderStatusParams,
  UpdateOrderStatusBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/orders", async (req, res): Promise<void> => {
  const parsed = CreateOrderBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { items, ...orderData } = parsed.data;

  const productIds = items.map((i) => i.productId);
  const products = await db
    .select()
    .from(productsTable)
    .where(
      productIds.length === 1
        ? eq(productsTable.id, productIds[0]!)
        : eq(productsTable.id, productIds[0]!)
    );

  const allProducts = await db.select().from(productsTable);
  const productMap = new Map(allProducts.map((p) => [p.id, p]));

  let totalAmount = 0;
  const orderItems: Array<{ productId: number; productName: string; quantity: number; price: number }> = [];

  for (const item of items) {
    const product = productMap.get(item.productId);
    if (!product) {
      res.status(400).json({ error: `Product with id ${item.productId} not found` });
      return;
    }
    const price = parseFloat(product.price);
    totalAmount += price * item.quantity;
    orderItems.push({
      productId: item.productId,
      productName: product.name,
      quantity: item.quantity,
      price,
    });
  }

  const [order] = await db
    .insert(ordersTable)
    .values({
      ...orderData,
      items: orderItems,
      totalAmount: String(totalAmount.toFixed(2)),
      status: "pending",
    })
    .returning();

  res.status(201).json({
    ...order,
    totalAmount: parseFloat(order.totalAmount),
    items: order.items,
  });
});

router.get("/admin/orders", async (req, res): Promise<void> => {
  const parsed = ListOrdersQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { status } = parsed.data;

  const orders = status
    ? await db.select().from(ordersTable).where(eq(ordersTable.status, status)).orderBy(ordersTable.createdAt)
    : await db.select().from(ordersTable).orderBy(ordersTable.createdAt);

  const mapped = orders.map((o) => ({
    ...o,
    totalAmount: parseFloat(o.totalAmount),
    items: o.items,
  }));

  res.json(mapped);
});

router.patch("/admin/orders/:id", async (req, res): Promise<void> => {
  const params = UpdateOrderStatusParams.safeParse({ id: req.params["id"] });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateOrderStatusBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [order] = await db
    .update(ordersTable)
    .set({ status: parsed.data.status })
    .where(eq(ordersTable.id, params.data.id))
    .returning();

  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }

  res.json({ ...order, totalAmount: parseFloat(order.totalAmount), items: order.items });
});

export default router;
