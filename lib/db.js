import dns from "node:dns/promises";
dns.setServers(["8.8.8.8", "1.1.1.1", "1.0.0.1"]);
dns.setDefaultResultOrder("ipv4first");

import mongoose from "mongoose";

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");
};

export default connectDB;
