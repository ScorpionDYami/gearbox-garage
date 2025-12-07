import pool from "../../config/db.js";

const getAllCategories = async () => {
    const [rows] = await pool.query("SELECT * FROM categorias");
    return rows;
};

const getCategoryById = async (id) => {
    const [rows] = await pool.query("SELECT * FROM categorias WHERE id = ?", [id]);
    return rows[0];
};

const createCategory = async (nombre, descripcion) => {
    const [result] = await pool.query("INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)", [nombre, descripcion]);
    return result.insertId;
};

const updateCategory = async (id, nombre, descripcion) => {
    const [result] = await pool.query("UPDATE categorias SET nombre = ?, descripcion = ? WHERE id = ?", [nombre, descripcion, id]);
    return result.affectedRows > 0;
};

const deleteCategory = async (id) => {
    const [result] = await pool.query("DELETE FROM categorias WHERE id = ?", [id]);
    return result.affectedRows > 0;
};

export { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory };
