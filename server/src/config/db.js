import dns from "node:dns";
import mongoose from "mongoose";

export const connectDatabase = async (uri) => {
    // The default DNS for some networks fails to resolve the MongoDB Atlas address.
    dns.setServers(["8.8.8.8", "1.1.1.1"]);

    await mongoose.connect(uri);
    console.log("Connected to the database");
};
