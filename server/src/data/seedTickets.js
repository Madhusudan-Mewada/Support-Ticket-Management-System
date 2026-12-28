import Ticket from "../models/Ticket.js";

const seedTickets = [
    {
        customerName: "Rahul Sharma",
        customerEmail: "rahul@example.com",
        subject: "Payment failed",
        description: "Amount was deducted but the order was not placed.",
        priority: "High",
        status: "Open"
    },
    {
        customerName: "Priya Verma",
        customerEmail: "priya@example.com",
        subject: "Unable to update profile",
        description: "Save button does not work on the profile page.",
        priority: "Medium",
        status: "In Progress"
    },
    {
        customerName: "Amit Patel",
        customerEmail: "amit@example.com",
        subject: "Invoice request",
        description: "Please send the invoice for last month.",
        priority: "Low",
        status: "Resolved"
    }
];

// If the collection is empty, insert the seed data.
export const seedTicketsIfEmpty = async () => {
    if ((await Ticket.countDocuments()) > 0) return;

    await Ticket.insertMany(seedTickets);
    console.log("Seed data added");
};
