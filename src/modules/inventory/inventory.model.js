import pool from "../../config/db.js";

const getAllItems = async () => {
    const [rows] = await pool.query(
        "SELECT i.*, c.nombre as categoria_nombre FROM inventario i JOIN categorias c ON i.categoria_id = c.id"
    );
    return rows;
};

const getItemById = async (id) => {
    const [rows] = await pool.query(
        "SELECT i.*, c.nombre as categoria_nombre FROM inventario i JOIN categorias c ON i.categoria_id = c.id WHERE i.id = ?",
        [id]
    );
    return rows[0];
};

const createItem = async (data) => {
    const { nombre, descripcion, categoria_id, cantidad, stock_minimo, unidad, imagen_url } = data;
    const [result] = await pool.query(
        "INSERT INTO inventario (nombre, descripcion, categoria_id, cantidad, stock_minimo, unidad, imagen_url) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [nombre, descripcion, categoria_id, cantidad || 0, stock_minimo || 0, unidad, imagen_url]
    );
    return result.insertId;
};

const updateItem = async (id, data) => {
    const { nombre, descripcion, categoria_id, cantidad, stock_minimo, unidad, imagen_url } = data;
    const [result] = await pool.query(
        "UPDATE inventario SET nombre = ?, descripcion = ?, categoria_id = ?, cantidad = ?, stock_minimo = ?, unidad = ?, imagen_url = ? WHERE id = ?",
        [nombre, descripcion, categoria_id, cantidad, stock_minimo, unidad, imagen_url, id]
    );
    return result.affectedRows > 0;
};

const updateItemStock = async (id, quantity, operation = 'ADD') => {
    let query = "";
    if (operation === 'ADD') {
        query = "UPDATE inventario SET cantidad = cantidad + ? WHERE id = ?";
    } else {
        query = "UPDATE inventario SET cantidad = cantidad - ? WHERE id = ?";
    }
    const [result] = await pool.query(query, [quantity, id]);
    return result.affectedRows > 0;
};

const deleteItem = async (id) => {
    const [result] = await pool.query("DELETE FROM inventario WHERE id = ?", [id]);
    return result.affectedRows > 0;
};

export { getAllItems, getItemById, createItem, updateItem, updateItemStock, deleteItem };
