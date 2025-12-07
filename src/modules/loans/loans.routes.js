import { Router } from "express";
import { listActiveLoans, registerReturn } from "./loans.controller.js";
import { verifyToken, authorizeRole } from "../../middlewares/authMiddleware.js";

const router = Router();

router.use(verifyToken);

router.get("/prestamos", listActiveLoans);
router.put("/prestamos/:id/devolucion", authorizeRole('admin'), registerReturn);

export default router;
