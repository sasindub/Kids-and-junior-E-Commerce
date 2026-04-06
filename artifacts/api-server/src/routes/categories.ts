import { Router, type IRouter } from "express";
import { db, productsTable } from "@workspace/db";
import { sql } from "drizzle-orm";

const router: IRouter = Router();

const CATEGORIES = [
  { id: "teddy-bears", name: "Teddy Bears", description: "Soft and cuddly teddy bears and stuffed animals" },
  { id: "baby-girl-clothes", name: "Baby Girl Clothes", description: "Adorable and stylish clothing for baby girls" },
  { id: "baby-boy-clothes", name: "Baby Boy Clothes", description: "Comfortable and fun clothing for baby boys" },
  { id: "toys", name: "Toys", description: "Educational and fun toys for kids of all ages" },
  { id: "baby-essentials", name: "Baby Essentials & Accessories", description: "Everything your baby needs day to day" },
];

router.get("/categories", async (_req, res): Promise<void> => {
  const counts = await db
    .select({
      category: productsTable.category,
      count: sql<number>`count(*)::int`,
    })
    .from(productsTable)
    .groupBy(productsTable.category);

  const countMap = new Map(counts.map((c) => [c.category, c.count]));

  const categories = CATEGORIES.map((cat) => ({
    ...cat,
    productCount: countMap.get(cat.id) ?? 0,
  }));

  res.json(categories);
});

export default router;
