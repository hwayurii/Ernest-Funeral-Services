import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { preplanningTable, insertPreplanningSchema } from "@workspace/db/schema";

const router: IRouter = Router();

router.post("/preplanning", async (req, res) => {
  try {
    const parsed = insertPreplanningSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid input", errors: parsed.error.issues });
    }
    const [created] = await db.insert(preplanningTable).values(parsed.data).returning();
    res.status(201).json({
      id: created.id,
      firstName: created.firstName,
      lastName: created.lastName,
      email: created.email,
      servicePreference: created.servicePreference,
      submittedAt: created.submittedAt.toISOString(),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
