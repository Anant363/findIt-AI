export const getHealthStatus = ()=>{
    return {
        status: "OK",
        timestamp: new Date().toISOString(),
        application: "FindIt AI"
    };
};