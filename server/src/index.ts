import express from "express";
import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "Support Engineer AI API",
    timestamp: new Date().toISOString()
  });
});

const chatSchema = z.object({
  message: z.string().trim().min(1).max(2000)
});

app.post("/api/agent/chat", (req, res) => {
  const result = chatSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      error: "Please provide a valid message.",
      details: result.error.flatten()
    });
  }

  const { message } = result.data;

  // Temporary deterministic response.
  // We'll replace this with the AI agent in Step 2.

  return res.json({
    success: true,
    message: "I received your message. The AI support engine will be connected in the next step.",
    receivedMessage: message,
    agent: "Support Engineer AI",
    mode: "development"
  });
});

app.listen(PORT, () => {
  console.log(`Support Engineer AI API running at http://localhost:${PORT}`);
});
