import app from "./app.js";
import { env } from "./config/env.js";
import connectDB from "./config/database.js";

const PORT = env.PORT;

const startServer = async ()=>{
    await connectDB();

    app.listen(PORT, ()=>{
        console.log(`FindIt AI server running on port ${PORT}`);
    });
};

startServer();