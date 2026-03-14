import { Router, type IRouter } from "express";
import healthRouter from "./health";
import servicesRouter from "./services";
import packagesRouter from "./packages";
import obituariesRouter from "./obituaries";
import inquiriesRouter from "./inquiries";
import preplanningRouter from "./preplanning";

const router: IRouter = Router();

router.use(healthRouter);
router.use(servicesRouter);
router.use(packagesRouter);
router.use(obituariesRouter);
router.use(inquiriesRouter);
router.use(preplanningRouter);

export default router;
