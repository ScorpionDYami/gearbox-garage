import pool from "../../config/db.js";

const createMovement = async (data) => {
    const { inventario_id, usuario_id, tipo, cantidad, motivo } = data;
    const [result] = await pool.query(
        "INSERT INTO movimientos (inventario_id, usuario_id, tipo, cantidad, motivo) VALUES (?, ?, ?, ?, ?)",
        [inventario_id, usuario_id, tipo, cantidad, motivo]
    );
    return result.insertId;
};

const getAllMovements = async () => {
    const [rows] = await pool.query(
        "SELECT m.*, i.nombre as item_nombre, u.nombre as usuario_nombre FROM movimientos m JOIN inventario i ON m.inventario_id = i.id JOIN usuarios u ON m.usuario_id = u.id ORDER BY m.fecha DESC"
    );
    return rows;
};

export { createMovement, getAllMovements };
