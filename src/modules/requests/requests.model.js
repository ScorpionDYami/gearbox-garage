import pool from "../../config/db.js";

// Solicitudes
const createRequest = async (usuario_id, motivo) => {
    const [result] = await pool.query(
        "INSERT INTO solicitudes (usuario_id, motivo) VALUES (?, ?)",
        [usuario_id, motivo]
    );
    return result.insertId;
};

const getRequestById = async (id) => {
    const [rows] = await pool.query(
        "SELECT s.*, u.nombre as usuario_nombre FROM solicitudes s JOIN usuarios u ON s.usuario_id = u.id WHERE s.id = ?",
        [id]
    );
    return rows[0];
};

const getAllRequests = async () => {
    const [rows] = await pool.query(
        "SELECT s.*, u.nombre as usuario_nombre FROM solicitudes s JOIN usuarios u ON s.usuario_id = u.id ORDER BY s.created_at DESC"
    );
    return rows;
};

const updateRequestStatus = async (id, estado) => {
    const [result] = await pool.query(
        "UPDATE solicitudes SET estado = ? WHERE id = ?",
        [estado, id]
    );
    return result.affectedRows > 0;
};

// Solicitud Items
const addRequestItem = async (solicitud_id, inventario_id, cantidad) => {
    const [result] = await pool.query(
        "INSERT INTO solicitud_items (solicitud_id, inventario_id, cantidad) VALUES (?, ?, ?)",
        [solicitud_id, inventario_id, cantidad]
    );
    return result.insertId;
};

const getRequestItems = async (solicitud_id) => {
    const [rows] = await pool.query(
        "SELECT si.*, i.nombre as item_nombre, i.unidad FROM solicitud_items si JOIN inventario i ON si.inventario_id = i.id WHERE si.solicitud_id = ?",
        [solicitud_id]
    );
    return rows;
};

export { createRequest, getRequestById, getAllRequests, updateRequestStatus, addRequestItem, getRequestItems };
