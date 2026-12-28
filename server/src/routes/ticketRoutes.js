import { Router } from "express";
import {
    createTicket,
    deleteTicket,
    getTicketById,
    getTickets,
    updateTicket
} from "../controllers/ticketController.js";

const router = Router();

router.route("/").get(getTickets).post(createTicket);
router.route("/:id").get(getTicketById).put(updateTicket).delete(deleteTicket);

export default router;
