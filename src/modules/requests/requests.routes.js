import { Router } from "express";
import { listRequests, getRequestDetail, createNewRequest, processRequest } from "./requests.controller.js";
import { verifyToken, authorizeRole } from "../../middlewares/authMiddleware.js";

const router = Router();

router.use(verifyToken);

router.get("/solicitudes", listRequests);
router.get("/solicitudes/:id", getRequestDetail);
router.post("/solicitudes", createNewRequest);

// Admin process
router.put("/solicitudes/:id/process", authorizeRole('admin'), processRequest);

export default router;
