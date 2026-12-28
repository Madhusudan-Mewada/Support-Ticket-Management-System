export const sendResponse = (res, status, message, { data = null, error = null } = {}) =>
    res.status(status).json({
        isSuccess: status < 400,
        message,
        timestamp: new Date().toISOString(),
        error,
        data
    });
