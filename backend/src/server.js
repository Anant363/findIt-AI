import app from "./app.js";
import "dotenv/config";
import connectDB from "./config/database.js";

const PORT = process.env.PORT || 5000;

const startServer = async ()=>{
    await connectDB();

    app.listen(PORT, ()=>{
        console.log(`FindIt AI server running on port ${PORT}`);
    });
};

startServer();