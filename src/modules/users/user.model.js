import pool from "../../config/db.js";

const createUser = async (userData) => {
    const { nombre, numero_empleado, password_hash, rol_id } = userData;
    const [result] = await pool.query(
        "INSERT INTO usuarios (nombre, numero_empleado, password_hash, rol_id) VALUES (?, ?, ?, ?)",
        [nombre, numero_empleado, password_hash, rol_id]
    );
    return result.insertId;
};

const getUserByEmployeeNumber = async (numero_empleado) => {
    const [rows] = await pool.query(
        "SELECT u.*, r.nombre as rol_nombre FROM usuarios u JOIN roles r ON u.rol_id = r.id WHERE numero_empleado = ?",
        [numero_empleado]
    );
    return rows[0];
};

const getUserById = async (id) => {
    const [rows] = await pool.query(
        "SELECT u.id, u.nombre, u.numero_empleado, u.rol_id, u.activo, r.nombre as rol_nombre FROM usuarios u JOIN roles r ON u.rol_id = r.id WHERE u.id = ?",
        [id]
    );
    return rows[0];
};

const getAllUsers = async () => {
    const [rows] = await pool.query(
        "SELECT u.id, u.nombre, u.numero_empleado, u.rol_id, u.activo, r.nombre as rol_nombre FROM usuarios u JOIN roles r ON u.rol_id = r.id"
    );
    return rows;
};

const updateUser = async (id, userData) => {
    const { nombre, numero_empleado, rol_id, activo } = userData;
    const [result] = await pool.query(
        "UPDATE usuarios SET nombre = ?, numero_empleado = ?, rol_id = ?, activo = ? WHERE id = ?",
        [nombre, numero_empleado, rol_id, activo, id]
    );
    return result.affectedRows > 0;
};

const deleteUser = async (id) => {
    // Soft delete usually preferred, but schema has 'activo' column.
    const [result] = await pool.query("UPDATE usuarios SET activo = FALSE WHERE id = ?", [id]);
    return result.affectedRows > 0;
};

export { createUser, getUserByEmployeeNumber, getUserById, getAllUsers, updateUser, deleteUser };