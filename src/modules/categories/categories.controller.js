import { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory } from "./categories.model.js";
import { errorHandlerController } from "../../helpers/errorHandlerController.js";

const listCategories = async (req, res) => {
    try {
        const categories = await getAllCategories();
        res.json(categories);
    } catch (error) {
        errorHandlerController("Error al obtener categorías", 500, res, error);
    }
};

const getCategory = async (req, res) => {
    try {
        const category = await getCategoryById(req.params.id);
        if (!category) return errorHandlerController("Categoría no encontrada", 404, res);
        res.json(category);
    } catch (error) {
        errorHandlerController("Error al obtener la categoría", 500, res, error);
    }
};

const createNewCategory = async (req, res) => {
    const { nombre, descripcion } = req.body;
    if (!nombre) return errorHandlerController("El nombre es obligatorio", 400, res);
    try {
        const id = await createCategory(nombre, descripcion);
        res.status(201).json({ message: "Categoría creada", id });
    } catch (error) {
        errorHandlerController("Error al crear categoría", 500, res, error);
    }
};

const updateCategoryInfo = async (req, res) => {
    const { nombre, descripcion } = req.body;
    try {
        const updated = await updateCategory(req.params.id, nombre, descripcion);
        if (!updated) return errorHandlerController("Categoría no encontrada", 404, res);
        res.json({ message: "Categoría actualizada" });
    } catch (error) {
        errorHandlerController("Error al actualizar categoría", 500, res, error);
    }
};

const removeCategory = async (req, res) => {
    try {
        const deleted = await deleteCategory(req.params.id);
        if (!deleted) return errorHandlerController("Categoría no encontrada", 404, res);
        res.json({ message: "Categoría eliminada" });
    } catch (error) {
        errorHandlerController("Error al eliminar categoría", 500, res, error);
    }
};

export { listCategories, getCategory, createNewCategory, updateCategoryInfo, removeCategory };
