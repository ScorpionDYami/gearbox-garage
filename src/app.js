import express from "express";
import dotenv from "dotenv";
import cookie from "cookie-parser";
import cors from "cors";
import { corsOptions } from "./config/cors.js";
import rateLimit from "express-rate-limit";

// Rutas
import authRoutes from "./modules/auth/auth.routes.js";
import userRoutes from "./modules/users/user.routes.js";
import categoriesRoutes from "./modules/categories/categories.routes.js";
import inventoryRoutes from "./modules/inventory/inventory.routes.js";
import requestsRoutes from "./modules/requests/requests.routes.js";
import movementsRoutes from "./modules/movements/movements.routes.js";
import loansRoutes from "./modules/loans/loans.routes.js";
import auditRoutes from "./modules/audit/audit.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.disable("x-powered-by");
app.use(express.json());
app.use(cookie());
app.use(cors(corsOptions));

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Demasiadas peticiones, intenta de nuevo más tarde",
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: "Demasiados intentos de inicio de sesión, intenta en 15 minutos",
  skipSuccessfulRequests: true,
});

app.use(generalLimiter);

app.use("/auth", authLimiter, authRoutes);
app.use(userRoutes);
app.use(categoriesRoutes);
app.use(inventoryRoutes);
app.use(requestsRoutes);
app.use(movementsRoutes);
app.use(loansRoutes);
app.use(auditRoutes);

app.use((err, req, res, next) => {
  console.error("🔥 Server Error:", err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en el puerto: ${PORT}`);
});
