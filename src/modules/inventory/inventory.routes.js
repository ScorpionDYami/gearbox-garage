import { Router } from "express";
import { listItems, getItem, createNewItem, updateItemInfo, removeItem } from "./inventory.controller.js";
import { verifyToken, authorizeRole } from "../../middlewares/authMiddleware.js";

const router = Router();

router.use(verifyToken);

router.get("/inventario", listItems);
router.get("/inventario/:id", getItem);

// Admin only
router.post("/inventario", authorizeRole('admin'), createNewItem);
router.put("/inventario/:id", authorizeRole('admin'), updateItemInfo);
router.delete("/inventario/:id", authorizeRole('admin'), removeItem);

export default router;
