import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { inquiriesTable, insertInquirySchema } from "@workspace/db/schema";

const router: IRouter = Router();

router.post("/inquiries", async (req, res) => {
  try {
    const parsed = insertInquirySchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid input", errors: parsed.error.issues });
    }
    const [created] = await db.insert(inquiriesTable).values(parsed.data).returning();
    res.status(201).json({
      id: created.id,
      firstName: created.firstName,
      lastName: created.lastName,
      email: created.email,
      phone: created.phone ?? null,
      inquiryType: created.inquiryType,
      message: created.message,
      preferredContact: created.preferredContact,
      submittedAt: created.submittedAt.toISOString(),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
