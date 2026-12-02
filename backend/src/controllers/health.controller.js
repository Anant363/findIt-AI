import { getHealthStatus } from "../services/health.service.js";

export const getHealth = (req, res)=>{
    const healthData = getHealthStatus();

    res.status(200).json({
        success: true,
        message: "FindIt AI backend is running!",
        data: healthData
    });
};