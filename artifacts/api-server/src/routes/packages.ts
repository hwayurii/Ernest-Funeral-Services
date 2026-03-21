import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { funeralPackagesTable } from "@workspace/db/schema";

const router: IRouter = Router();

router.get("/packages", async (_req, res) => {
  try {
    const packages = await db.select().from(funeralPackagesTable).orderBy(funeralPackagesTable.price);
    res.json(packages.map(p => ({
      id: p.id,
      name: p.name,
      tier: p.tier,
      description: p.description,
      price: Number(p.price),
      includedServices: Array.isArray(p.includedServices)
        ? p.includedServices
        : typeof p.includedServices === "string"
          ? JSON.parse(p.includedServices)
          : [],
      isFeatured: p.isFeatured,
    })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
