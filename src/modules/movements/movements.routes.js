import { Router } from "express";
import { listMovements, registerMovement } from "./movements.controller.js";
import { verifyToken } from "../../middlewares/authMiddleware.js";

const router = Router();

router.use(verifyToken);

router.get("/movements", listMovements);
router.post("/movements", registerMovement);

export default router;
