import { createMovement, getAllMovements } from "./movements.model.js";
import { updateItemStock, getItemById } from "../inventory/inventory.model.js";
import { errorHandlerController } from "../../helpers/errorHandlerController.js";

const listMovements = async (req, res) => {
    try {
        const movements = await getAllMovements();
        res.json(movements);
    } catch (error) {
        errorHandlerController("Error al obtener movimientos", 500, res, error);
    }
};

const registerMovement = async (req, res) => {
    const { inventario_id, tipo, cantidad, motivo } = req.body;
    const usuario_id = req.user.id_user; // Admin executing the movement

    if (!inventario_id || !tipo || !cantidad) {
        return errorHandlerController("Todos los campos son obligatorios", 400, res);
    }

    try {
        const item = await getItemById(inventario_id);
        if (!item) return errorHandlerController("Item no encontrado", 404, res);

        if (tipo === 'ENTRADA') {
            await updateItemStock(inventario_id, cantidad, 'ADD');
        } else if (tipo === 'SALIDA') {
            if (item.cantidad < cantidad) {
                return errorHandlerController("Stock insuficiente", 400, res);
            }
            await updateItemStock(inventario_id, cantidad, 'SUBTRACT');
        } else {
            return errorHandlerController("Tipo de movimiento inválido", 400, res);
        }

        const id = await createMovement({ inventario_id, usuario_id, tipo, cantidad, motivo });
        res.status(201).json({ message: "Movimiento registrado", id });

    } catch (error) {
        errorHandlerController("Error al registrar movimiento", 500, res, error);
    }
};

export { listMovements, registerMovement };
