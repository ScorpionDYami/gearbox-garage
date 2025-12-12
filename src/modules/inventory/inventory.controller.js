import { getAllItems, getItemById, createItem, updateItem, deleteItem } from "./inventory.model.js";
import { errorHandlerController } from "../../helpers/errorHandlerController.js";

const listItems = async (req, res) => {
    try {
        const items = await getAllItems();
        res.json(items);
    } catch (error) {
        errorHandlerController("Error al obtener inventario", 500, res, error);
    }
};

const getItem = async (req, res) => {
    try {
        const item = await getItemById(req.params.id);
        if (!item) return errorHandlerController("Item no encontrado", 404, res);
        res.json(item);
    } catch (error) {
        errorHandlerController("Error al obtener item", 500, res, error);
    }
};

const createNewItem = async (req, res) => {
    const { nombre, descripcion, categoria_id, cantidad, stock_minimo, unidad } = req.body;
    let imagen_url = null;

    if (req.file) {
        imagen_url = req.file.path;
    }

    if (!nombre || !categoria_id) return errorHandlerController("Nombre y Categoría son obligatorios", 400, res);
    try {
        const id = await createItem({ nombre, descripcion, categoria_id, cantidad, stock_minimo, unidad, imagen_url });
        res.status(201).json({ message: "Item creado", id, imagen_url });
    } catch (error) {
        errorHandlerController("Error al crear item", 500, res, error);
    }
};

const updateItemInfo = async (req, res) => {
    try {
        const { nombre, descripcion, categoria_id, cantidad, stock_minimo, unidad } = req.body;
        let data = { nombre, descripcion, categoria_id, cantidad, stock_minimo, unidad };

        if (req.file) {
            data.imagen_url = req.file.path;
        } else if (req.body.imagen_url) {
           data.imagen_url = req.body.imagen_url;
        }

        const updated = await updateItem(req.params.id, data);
        if (!updated) return errorHandlerController("Item no encontrado", 404, res);
        res.json({ message: "Item actualizado" });
    } catch (error) {
        errorHandlerController("Error al actualizar item", 500, res, error);
    }
};

const removeItem = async (req, res) => {
    try {
        const deleted = await deleteItem(req.params.id);
        if (!deleted) return errorHandlerController("Item no encontrado", 404, res);
        res.json({ message: "Item eliminado" });
    } catch (error) {
        errorHandlerController("Error al eliminar item", 500, res, error);
    }
};

export { listItems, getItem, createNewItem, updateItemInfo, removeItem };
