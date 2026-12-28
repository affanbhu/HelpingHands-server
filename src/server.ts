import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db";
import eventRoutes from "./routes/event.routes";

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Health check
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "HelpingHands server is running!",
  });
});

// Event API routes
app.use("/api/events", eventRoutes);

async function startServer() {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`HelpingHands server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
