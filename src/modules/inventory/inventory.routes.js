import { Router } from "express";
import { listItems, getItem, createNewItem, updateItemInfo, removeItem } from "./inventory.controller.js";
import { verifyToken, authorizeRole } from "../../middlewares/authMiddleware.js";
import upload from "../../middlewares/uploadMiddleware.js";

const router = Router();

router.use(verifyToken);

router.get("/inventario", listItems);
router.get("/inventario/:id", getItem);

// Admin only
router.post("/inventario", authorizeRole('admin'), upload.single('imagen'), createNewItem);
router.put("/inventario/:id", authorizeRole('admin'), upload.single('imagen'), updateItemInfo);
router.delete("/inventario/:id", authorizeRole('admin'), removeItem);

export default router;
