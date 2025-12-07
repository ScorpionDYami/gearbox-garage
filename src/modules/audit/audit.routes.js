import { Router } from "express";
import { getAuditLogs } from "./audit.model.js";
import { verifyToken, authorizeRole } from "../../middlewares/authMiddleware.js";
import { errorHandlerController } from "../../helpers/errorHandlerController.js";

const router = Router();

const listLogs = async (req, res) => {
    try {
        const logs = await getAuditLogs();
        res.json(logs);
    } catch (error) {
        errorHandlerController("Error al obtener auditoria", 500, res, error);
    }
};

router.use(verifyToken);
router.get("/auditoria", authorizeRole('admin'), listLogs);

export default router;
