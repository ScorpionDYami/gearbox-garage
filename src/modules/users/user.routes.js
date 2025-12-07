import { Router } from "express";
import { listUsers, getUser, updateUserInfo, removeUser } from "./user.controller.js";
import { verifyToken, authorizeRole } from "../../middlewares/authMiddleware.js";

const router = Router();

router.use(verifyToken);

router.get("/usuarios", authorizeRole('admin'), listUsers);
router.get("/usuarios/:id", authorizeRole('admin'), getUser);
router.put("/usuarios/:id", authorizeRole('admin'), updateUserInfo);
router.delete("/usuarios/:id", authorizeRole('admin'), removeUser);

export default router;