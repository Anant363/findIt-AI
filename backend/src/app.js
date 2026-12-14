import express from "express";

import healthRoutes from "./routes/health.routes.js";
import authRoutes from "./routes/auth.routes.js";
import itemRoutes from "./routes/item.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import notificationRoutes from "./routes/notification.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import adminDashboardRoutes from "./routes/admin-dashboard.routes.js";

import errorHandler from "./middleware/error.middleware.js";

import helmet from "helmet";
import cors from "cors";

import { uploadDirectory } from "./utils/image-storage.js";

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(helmet());

app.use(express.json({
    limit: "10kb"
}));

app.use(
    "/uploads",
    express.static(uploadDirectory, {
        index: false,
        dotfiles: "deny",
        maxAge: "1d"
    })
);

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to FindIt AI"
    });
});

app.use("/api/v1/health", healthRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/items", itemRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);
app.use("/api/v1/notifications", notificationRoutes);
app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1/admin/dashboard", adminDashboardRoutes);

app.use(errorHandler);

export default app;