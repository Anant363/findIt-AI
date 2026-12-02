export const getHealth = (req, res)=>{
    res.status(200).json({
        success: true,
        message: "FindIt AI backend is running!",
        data: {
            status: "OK",
            timestamp: new Date().toISOString()
        }
    });
};