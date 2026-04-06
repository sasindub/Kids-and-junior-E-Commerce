import { Router, type IRouter } from "express";
import { db, productsTable, ordersTable } from "@workspace/db";
import { eq, sql, gte } from "drizzle-orm";

const router: IRouter = Router();

router.get("/store/summary", async (_req, res): Promise<void> => {
  const [productCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(productsTable);

  const [orderCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(ordersTable);

  const [pendingCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(ordersTable)
    .where(eq(ordersTable.status, "pending"));

  const [revenueResult] = await db
    .select({ total: sql<number>`coalesce(sum(total_amount::numeric), 0)::float` })
    .from(ordersTable);

  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const [recentCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(ordersTable)
    .where(gte(ordersTable.createdAt, sevenDaysAgo));

  res.json({
    totalProducts: productCount?.count ?? 0,
    totalOrders: orderCount?.count ?? 0,
    pendingOrders: pendingCount?.count ?? 0,
    totalRevenue: revenueResult?.total ?? 0,
    recentOrdersCount: recentCount?.count ?? 0,
  });
});

export default router;
