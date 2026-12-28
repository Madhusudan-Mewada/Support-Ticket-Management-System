import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();
const port = process.env.PORT || 5000;
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

// ---------- Ticket model ----------
const ticketSchema = new mongoose.Schema(
    {
        customerName: { type: String, required: true, trim: true },
        customerEmail: { type: String, required: true, trim: true, match: [/^\S+@\S+\.\S+$/, "Invalid email address"] },
        subject: { type: String, required: true, trim: true },
        description: { type: String, required: true, trim: true },
        priority: { type: String, required: true, enum: ["Low", "Medium", "High"] },
        status: { type: String, enum: ["Open", "In Progress", "Resolved"], default: "Open" }
    },
    { timestamps: true }
);

const Ticket = mongoose.model("Ticket", ticketSchema);

// ---------- Seed data ----------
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

// ---------- APIs ----------
app.get("/api/tickets", async (req, res) => {
    try {
        const data = await Ticket.find().sort({ createdAt: -1 });

        return res.status(200).json({
            isSuccess: true,
            message: "Data fetched successfully",
            timestamp: new Date().toISOString(),
            error: null,
            data: { result: data, totalRecords: data.length }
        });
    } catch (err) {
        console.log("Error fetching data:", err);
        return res.status(500).json({
            isSuccess: false,
            message: "Error fetching data",
            timestamp: new Date().toISOString(),
            error: err.message,
            data: null
        });
    }
});

app.get("/api/tickets/:id", async (req, res) => {
    try {
        const data = await Ticket.findById(req.params.id);

        if (!data) {
            return res.status(404).json({
                isSuccess: false,
                message: "Ticket not found",
                timestamp: new Date().toISOString(),
                error: null,
                data: null
            });
        }

        return res.status(200).json({
            isSuccess: true,
            message: "Data fetched successfully",
            timestamp: new Date().toISOString(),
            error: null,
            data: { result: data, totalRecords: 1 }
        });
    } catch (err) {
        console.log("Error fetching data:", err);
        return res.status(500).json({
            isSuccess: false,
            message: "Error fetching data",
            timestamp: new Date().toISOString(),
            error: err.message,
            data: null
        });
    }
});

app.post("/api/tickets", async (req, res) => {
    try {
        const data = await Ticket.create(req.body);

        return res.status(201).json({
            isSuccess: true,
            message: "Data inserted successfully",
            timestamp: new Date().toISOString(),
            error: null,
            data: { result: data, totalRecords: 1 }
        });
    } catch (err) {
        console.log("Error inserting data:", err);
        return res.status(500).json({
            isSuccess: false,
            message: "Error inserting data",
            timestamp: new Date().toISOString(),
            error: err.message,
            data: null
        });
    }
});

app.put("/api/tickets/:id", async (req, res) => {
    try {
        const data = await Ticket.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });

        if (!data) {
            return res.status(404).json({
                isSuccess: false,
                message: "Ticket not found",
                timestamp: new Date().toISOString(),
                error: null,
                data: null
            });
        }

        return res.status(200).json({
            isSuccess: true,
            message: "Data updated successfully",
            timestamp: new Date().toISOString(),
            error: null,
            data: { result: data, totalRecords: 1 }
        });
    } catch (err) {
        console.log("Error updating data:", err);
        return res.status(500).json({
            isSuccess: false,
            message: "Error updating data",
            timestamp: new Date().toISOString(),
            error: err.message,
            data: null
        });
    }
});

app.delete("/api/tickets/:id", async (req, res) => {
    try {
        const data = await Ticket.findByIdAndDelete(req.params.id);

        if (!data) {
            return res.status(404).json({
                isSuccess: false,
                message: "Ticket not found",
                timestamp: new Date().toISOString(),
                error: null,
                data: null
            });
        }

        return res.status(200).json({
            isSuccess: true,
            message: "Data deleted successfully",
            timestamp: new Date().toISOString(),
            error: null,
            data: { result: data, totalRecords: 1 }
        });
    } catch (err) {
        console.log("Error deleting data:", err);
        return res.status(500).json({
            isSuccess: false,
            message: "Error deleting data",
            timestamp: new Date().toISOString(),
            error: err.message,
            data: null
        });
    }
});

// ---------- Database connect + server start ----------
try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to the database");

    // collection khali hai to seed data daal do
    if ((await Ticket.countDocuments()) === 0) {
        await Ticket.insertMany(seedTickets);
        console.log("Seed data added");
    }

    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
} catch (err) {
    console.error("Error connecting to the database:", err);
}
