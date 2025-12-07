import { getAllUsers, getUserById, updateUser, deleteUser } from "./user.model.js";
import { errorHandlerController } from "../../helpers/errorHandlerController.js";

const listUsers = async (req, res) => {
    try {
        const users = await getAllUsers();
        res.json(users);
    } catch (error) {
        errorHandlerController("Error al obtener usuarios", 500, res, error);
    }
};

const getUser = async (req, res) => {
    try {
        const user = await getUserById(req.params.id);
        if (!user) return errorHandlerController("Usuario no encontrado", 404, res);
        res.json(user);
    } catch (error) {
        errorHandlerController("Error al obtener usuario", 500, res, error);
    }
};

const updateUserInfo = async (req, res) => {
    try {
        const updated = await updateUser(req.params.id, req.body);
        if (!updated) return errorHandlerController("Usuario no encontrado", 404, res);
        res.json({ message: "Usuario actualizado" });
    } catch (error) {
        errorHandlerController("Error al actualizar usuario", 500, res, error);
    }
};

const removeUser = async (req, res) => {
    try {
        const deleted = await deleteUser(req.params.id);
        if (!deleted) return errorHandlerController("Usuario no encontrado", 404, res);
        res.json({ message: "Usuario desactivado" });
    } catch (error) {
        errorHandlerController("Error al desactivar usuario", 500, res, error);
    }
};

export { listUsers, getUser, updateUserInfo, removeUser };