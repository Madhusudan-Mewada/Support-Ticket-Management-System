import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDatabase } from "./config/db.js";
import { seedTicketsIfEmpty } from "./data/seedTickets.js";
import ticketRoutes from "./routes/ticketRoutes.js";

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/api/tickets", ticketRoutes);

try {
    await connectDatabase(process.env.MONGO_URI);
    await seedTicketsIfEmpty();

    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
} catch (err) {
    console.error("Error starting the server:", err);
}
