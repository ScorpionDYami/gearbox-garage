import { createLoan, updateLoanStatus, getActiveLoans, getLoanById } from "./loans.model.js";
import { errorHandlerController } from "../../helpers/errorHandlerController.js";

const listActiveLoans = async (req, res) => {
    try {
        const loans = await getActiveLoans();
        res.json(loans);
    } catch (error) {
        errorHandlerController("Error al listar prestamos activos", 500, res, error);
    }
};

const registerReturn = async (req, res) => {
    const loanId = req.params.id;

    try {
        const loan = await getLoanById(loanId);
        if (!loan) return errorHandlerController("Prestamo no encontrado", 404, res);

        if (loan.estado !== 'PRESTADO') {
            return errorHandlerController("La herramienta ya fue devuelta", 400, res);
        }

        await updateLoanStatus(loanId, 'DEVUELTO', new Date());

        res.json({ message: "Herramienta devuelta exitosamente" });
    } catch (error) {
        errorHandlerController("Error al registrar devolución", 500, res, error);
    }
};

export { listActiveLoans, registerReturn };
