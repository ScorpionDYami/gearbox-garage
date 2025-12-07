import pool from "../../config/db.js";

const createAuditLog = async (usuario_id, accion, descripcion) => {
    const [result] = await pool.query(
        "INSERT INTO auditoria (usuario_id, accion, descripcion) VALUES (?, ?, ?)",
        [usuario_id, accion, descripcion]
    );
    return result.insertId;
};

const getAuditLogs = async () => {
    const [rows] = await pool.query(
        "SELECT a.*, u.nombre as usuario_nombre FROM auditoria a LEFT JOIN usuarios u ON a.usuario_id = u.id ORDER BY a.fecha DESC LIMIT 100" // Limit for performance
    );
    return rows;
};

export { createAuditLog, getAuditLogs };
