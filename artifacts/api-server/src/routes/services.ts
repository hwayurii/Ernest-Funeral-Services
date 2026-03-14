import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { funeralServicesTable } from "@workspace/db/schema";

const router: IRouter = Router();

router.get("/services", async (_req, res) => {
  try {
    const services = await db.select().from(funeralServicesTable);
    res.json(services.map(s => ({
      id: s.id,
      name: s.name,
      category: s.category,
      description: s.description,
      priceFrom: Number(s.priceFrom),
      features: s.features as string[],
      isPopular: s.isPopular,
    })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
