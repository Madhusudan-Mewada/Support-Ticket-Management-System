import { sendResponse } from "./sendResponse.js";

// These errors arise from incorrect input by the client.
const CLIENT_ERRORS = ["ValidationError", "CastError"];

export const handleErrors = (errorMessage, handler) => async (req, res) => {
    try {
        await handler(req, res);
    } catch (err) {
        console.error(`${errorMessage}:`, err);

        const isClientError = CLIENT_ERRORS.includes(err.name);
        sendResponse(res, isClientError ? 400 : 500, errorMessage, {
            error: isClientError ? err.message : "Internal server error"
        });
    }
};
