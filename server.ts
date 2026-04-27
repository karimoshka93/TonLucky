import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { createClient } from "@supabase/supabase-js";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Supabase init (for server-side validation)
  const supabase = createClient(
    process.env.VITE_SUPABASE_URL || "",
    process.env.SUPABASE_SERVICE_ROLE_KEY || "" // Important: Use service role for backend logic
  );

  app.use(express.json());

  // API Route: Process Ticket Purchase
  app.post("/api/tickets/purchase", async (req, res) => {
    const { userId, roomId } = req.body;
    
    // 1. Verify user has enough balance
    // 2. Check if room is open
    // 3. Atomically join room and deduct balance
    
    res.json({ success: true, message: "Ticket purchased!" });
  });

  // API Route: Handle Withdrawals
  app.post("/api/withdraw", async (req, res) => {
    const { userId, amount, address } = req.body;
    // Here we would verify the withdrawal request and trigger a TON transaction
    res.json({ success: true, txHash: "mock_transaction_hash" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Lucky TON Server running on http://localhost:${PORT}`);
  });
}

startServer();
