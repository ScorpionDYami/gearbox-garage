import pool from "../../config/db.js";

const createLoan = async (solicitud_id, inventario_id, usuario_id) => {
    const [result] = await pool.query(
        "INSERT INTO prestamos (solicitud_id, inventario_id, usuario_id) VALUES (?, ?, ?)",
        [solicitud_id, inventario_id, usuario_id]
    );
    return result.insertId;
};

const updateLoanStatus = async (id, estado, fecha_devolucion = null) => {
    let query = "UPDATE prestamos SET estado = ?";
    const params = [estado];

    if (fecha_devolucion) {
        query += ", fecha_devolucion = ?";
        params.push(fecha_devolucion);
    }

    query += " WHERE id = ?";
    params.push(id);

    const [result] = await pool.query(query, params);
    return result.affectedRows > 0;
};

const getActiveLoans = async () => {
    const [rows] = await pool.query(
        "SELECT p.*, i.nombre as item_nombre, u.nombre as usuario_nombre FROM prestamos p JOIN inventario i ON p.inventario_id = i.id JOIN usuarios u ON p.usuario_id = u.id WHERE p.estado = 'PRESTADO'"
    );
    return rows;
};

const getLoanById = async (id) => {
    const [rows] = await pool.query(
        "SELECT p.*, i.nombre as item_nombre, u.nombre as usuario_nombre FROM prestamos p JOIN inventario i ON p.inventario_id = i.id JOIN usuarios u ON p.usuario_id = u.id WHERE p.id = ?",
        [id]
    );
    return rows[0];
};

export { createLoan, updateLoanStatus, getActiveLoans, getLoanById };
