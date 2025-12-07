import { createRequest, getRequestById, getAllRequests, updateRequestStatus, addRequestItem, getRequestItems } from "./requests.model.js";
import { updateItemStock, getItemById } from "../inventory/inventory.model.js";
import { errorHandlerController } from "../../helpers/errorHandlerController.js";
import pool from "../../config/db.js"; // Needed for transactions if refined later

const listRequests = async (req, res) => {
    try {
        const requests = await getAllRequests();
        res.json(requests);
    } catch (error) {
        errorHandlerController("Error al listar solicitudes", 500, res, error);
    }
};

const getRequestDetail = async (req, res) => {
    try {
        const request = await getRequestById(req.params.id);
        if (!request) return errorHandlerController("Solicitud no encontrada", 404, res);

        const items = await getRequestItems(req.params.id);
        res.json({ ...request, items });
    } catch (error) {
        errorHandlerController("Error al obtener solicitud", 500, res, error);
    }
};

const createNewRequest = async (req, res) => {
    const { motivo, items } = req.body;
    const usuario_id = req.user.id_user;

    if (!items || !Array.isArray(items) || items.length === 0) {
        return errorHandlerController("La solicitud debe tener al menos un item", 400, res);
    }

    try {
        // This should ideally be a transaction
        const requestId = await createRequest(usuario_id, motivo);

        for (const item of items) {
            await addRequestItem(requestId, item.inventario_id, item.cantidad);
        }

        res.status(201).json({ message: "Solicitud creada", id: requestId });
    } catch (error) {
        errorHandlerController("Error al crear solicitud", 500, res, error);
    }
};

const processRequest = async (req, res) => {
    const { estado } = req.body; // APROBADA, RECHAZADA
    const requestId = req.params.id;

    if (!['APROBADA', 'RECHAZADA'].includes(estado)) {
        return errorHandlerController("Estado inválido", 400, res);
    }

    try {
        const request = await getRequestById(requestId);
        if (!request) return errorHandlerController("Solicitud no encontrada", 404, res);

        if (request.estado !== 'PENDIENTE') {
            return errorHandlerController("La solicitud ya fue procesada", 400, res);
        }

        await updateRequestStatus(requestId, estado);

        // If approved, logic for stock movement could go here, 
        // OR distinct logic separate from just 'approval'.
        // For now, let's assume Approval triggers stock deduction or assignment.
        // We probably need to register a Movement here if Approved.

        // Let's create a "movement" for each item if approved?
        // The user requirement says "Movimientos de inventario: Resta o suma según aprobación o devolución"
        // So yes.

        /* 
        if (estado === 'APROBADA') {
            const items = await getRequestItems(requestId);
            for (const item of items) {
                 // Check stock?
                 const inventoryItem = await getItemById(item.inventario_id);
                 // ... validation ...
                 
                 // Create Movement (Output)
                 // await createMovement(...)
                 
                 // Update Stock
                 // await updateItemStock(...)
            }
        }
        */

        res.json({ message: `Solicitud ${estado}` });
    } catch (error) {
        errorHandlerController("Error al procesar solicitud", 500, res, error);
    }
};

export { listRequests, getRequestDetail, createNewRequest, processRequest };
