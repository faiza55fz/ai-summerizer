import { Router, type IRouter } from "express";
import healthRouter from "./health";
import chatRouter from "./chat";
import summarizeRouter from "./summarize";
import translateRouter from "./translate";

const router: IRouter = Router();

router.use(healthRouter);
router.use(chatRouter);
router.use(summarizeRouter);
router.use(translateRouter);

export default router;
