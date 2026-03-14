import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db } from "@workspace/db";
import { obituariesTable, insertObituarySchema } from "@workspace/db/schema";

const router: IRouter = Router();

router.get("/obituaries", async (_req, res) => {
  try {
    const obituaries = await db.select().from(obituariesTable).orderBy(obituariesTable.submittedAt);
    res.json(obituaries.map(o => ({
      id: o.id,
      name: o.name,
      birthDate: o.birthDate,
      deathDate: o.deathDate,
      biography: o.biography,
      serviceDate: o.serviceDate,
      serviceLocation: o.serviceLocation,
      photoUrl: o.photoUrl ?? null,
      submittedAt: o.submittedAt.toISOString(),
    })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/obituaries/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(404).json({ message: "Not found" });
    const [obituary] = await db.select().from(obituariesTable).where(eq(obituariesTable.id, id));
    if (!obituary) return res.status(404).json({ message: "Not found" });
    res.json({
      id: obituary.id,
      name: obituary.name,
      birthDate: obituary.birthDate,
      deathDate: obituary.deathDate,
      biography: obituary.biography,
      serviceDate: obituary.serviceDate,
      serviceLocation: obituary.serviceLocation,
      photoUrl: obituary.photoUrl ?? null,
      submittedAt: obituary.submittedAt.toISOString(),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/obituaries", async (req, res) => {
  try {
    const parsed = insertObituarySchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid input", errors: parsed.error.issues });
    }
    const [created] = await db.insert(obituariesTable).values(parsed.data).returning();
    res.status(201).json({
      id: created.id,
      name: created.name,
      birthDate: created.birthDate,
      deathDate: created.deathDate,
      biography: created.biography,
      serviceDate: created.serviceDate,
      serviceLocation: created.serviceLocation,
      photoUrl: created.photoUrl ?? null,
      submittedAt: created.submittedAt.toISOString(),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
