import Ticket from "../models/Ticket.js";
import { handleErrors } from "../utils/handleErrors.js";
import { sendResponse } from "../utils/sendResponse.js";

const sendTicket = (res, ticket, message, status = 200) => {
    if (!ticket) return sendResponse(res, 404, "Ticket not found");

    return sendResponse(res, status, message, { data: { result: ticket, totalRecords: 1 } });
};

export const getTickets = handleErrors("Error fetching data", async (req, res) => {
    const tickets = await Ticket.find().sort({ createdAt: -1 });

    sendResponse(res, 200, "Data fetched successfully", {
        data: { result: tickets, totalRecords: tickets.length }
    });
});

export const getTicketById = handleErrors("Error fetching data", async (req, res) => {
    const ticket = await Ticket.findById(req.params.id);
    sendTicket(res, ticket, "Data fetched successfully");
});

export const createTicket = handleErrors("Error inserting data", async (req, res) => {
    const ticket = await Ticket.create(req.body);
    sendTicket(res, ticket, "Data inserted successfully", 201);
});

export const updateTicket = handleErrors("Error updating data", async (req, res) => {
    const ticket = await Ticket.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    sendTicket(res, ticket, "Data updated successfully");
});

export const deleteTicket = handleErrors("Error deleting data", async (req, res) => {
    const ticket = await Ticket.findByIdAndDelete(req.params.id);
    sendTicket(res, ticket, "Data deleted successfully");
});
