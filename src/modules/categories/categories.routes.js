import { Router } from "express";
import { listCategories, getCategory, createNewCategory, updateCategoryInfo, removeCategory } from "./categories.controller.js";
import { verifyToken, authorizeRole } from "../../middlewares/authMiddleware.js";

const router = Router();

router.use(verifyToken);

router.get("/categorias", listCategories); // Spanish URI
router.get("/categorias/:id", getCategory);

// Admin only
router.post("/categorias", authorizeRole('admin'), createNewCategory);
router.put("/categorias/:id", authorizeRole('admin'), updateCategoryInfo);
router.delete("/categorias/:id", authorizeRole('admin'), removeCategory);

export default router;
