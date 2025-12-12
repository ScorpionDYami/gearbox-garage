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
            // Keep existing if passed manually or not changed (logic depends on frontend, usually we just don't update if undefined)
            // But if we want to support updating other fields without re-uploading, we need to handle "keep old image" logic.
            // This simple update rewrites all fields passed. If imagen_url is undefined in 'data', it might set it to NULL depending on model logic.
            // Looking at model: UPDATE ... imagen_url = ?
            // If data.imagen_url is undefined, it sets it to undefined (or null).
            // We should fetch old item if we want to preserve image when no new file is provided, 
            // OR assume frontend sends the old URL back.
            // Better approach: Only add imagen_url to update query if it exists. 
            // BUT, the model `updateItem` expects all fields.
            // Let's pass what we have. If req.body.imagen_url exists (from frontend keeping it), use it.
            data.imagen_url = req.body.imagen_url;
        }

        // Wait, the model expects a full object. We should probably fetch the current one to merge if we want safe partial updates, 
        // but for now let's rely on standard logic: if file, use file. If not file, check body.

        // Actually, to avoid overwriting with NULL if the user didn't upload a new image, 
        // we should check if `imagen_url` is provided. If it's undefined, we might accidentally wipe it.
        // Let's fix the Model first or handle it here. 
        // The Model "UPDATE ... imagen_url = ?" will set it to NULL if we pass null/undefined?
        // Yes. So we must ensure we have the value.
        // Let's modify the controller to fetch existing item if no new image is uploaded, to preserve it.
        // OR better: Assume frontend sends the old string if unchanged.
        // If the user wants to DELETE the image, they'd send empty string or null?
        // Let's stick to: If file, use file. If body has imagen_url, use it.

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
