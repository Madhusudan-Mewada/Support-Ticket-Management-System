import mongoose from "mongoose";

const requiredText = { type: String, required: true, trim: true };

const ticketSchema = new mongoose.Schema(
    {
        customerName: requiredText,
        customerEmail: { ...requiredText, match: [/^\S+@\S+\.\S+$/, "Invalid email address"] },
        subject: requiredText,
        description: requiredText,
        priority: { type: String, required: true, enum: ["Low", "Medium", "High"] },
        status: { type: String, enum: ["Open", "In Progress", "Resolved"], default: "Open" }
    },
    { timestamps: true }
);

export default mongoose.model("Ticket", ticketSchema);
