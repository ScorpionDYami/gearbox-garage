import { getUserByEmployeeNumber, createUser } from "../users/user.model.js";
import { generateToken, generateRefreshToken } from "../../utils/jwt.js";
import { hashPassword, comparePassword } from "../../utils/hash.js";
import { errorHandlerController } from "../../helpers/errorHandlerController.js";
import { cookieOptions, clearOptions } from "../../config/cookies.js";

const registerController = async (req, res) => {
    const { nombre, numero_empleado, password, rol_id } = req.body;

    if (!nombre || !numero_empleado || !password || !rol_id) {
        return errorHandlerController("Todos los campos son obligatorios", 400, res);
    }

    try {
        const userExists = await getUserByEmployeeNumber(numero_empleado);
        if (userExists) {
            return errorHandlerController("El número de empleado ya existe", 400, res);
        }

        const password_hash = await hashPassword(password);
        const id = await createUser({ nombre, numero_empleado, password_hash, rol_id });

        res.status(201).json({ message: "Usuario creado exitosamente", id });
    } catch (error) {
        errorHandlerController("Error al registrar el usuario", 500, res, error);
    }
};

const loginController = async (req, res) => {
    const { numero_empleado, password } = req.body;

    if (!numero_empleado || !password) {
        return errorHandlerController("Todos los campos son obligatorios", 400, res);
    }

    try {
        const user = await getUserByEmployeeNumber(numero_empleado);
        if (!user) {
            return errorHandlerController("Credenciales inválidas", 401, res);
        }

        if (!user.activo) {
            return errorHandlerController("Usuario desactivado", 403, res);
        }

        const validPassword = await comparePassword(password, user.password_hash);
        if (!validPassword) {
            return errorHandlerController("Credenciales inválidas", 401, res);
        }

        // Use standard JWT format adapting to new user object
        const tokenUser = { id_user: user.id, role: user.rol_nombre }; // Mapping for jwt util

        const token = generateToken(tokenUser);
        const refreshToken = generateRefreshToken(tokenUser);

        res.cookie("token", token, {
            ...cookieOptions,
            maxAge: 15 * 60 * 1000
        });

        res.cookie("refreshToken", refreshToken, {
            ...cookieOptions,
            maxAge: 30 * 24 * 60 * 60 * 1000
        });

        res.json({
            message: "Inicio de sesión exitoso",
            user: { id: user.id, nombre: user.nombre, role: user.rol_nombre }
        });

    } catch (error) {
        errorHandlerController("Error al iniciar sesión", 500, res, error);
    }
};

const logoutController = async (req, res) => {
    res.clearCookie("token", clearOptions);
    res.clearCookie("refreshToken", clearOptions);
    res.json({ message: "Cierre de sesión exitoso" });
};

const refreshController = async (req, res) => {
    try {
        const user = req.user;
        const newToken = generateToken({ id_user: user.id_user, role: user.role });

        res.cookie("token", newToken, {
            ...cookieOptions,
            maxAge: 15 * 60 * 1000
        });
        res.json({ message: "Token renovado exitosamente" });
    } catch (error) {
        errorHandlerController("Error al renovar el token", 500, res, error);
    }
};

export { registerController, loginController, logoutController, refreshController };
