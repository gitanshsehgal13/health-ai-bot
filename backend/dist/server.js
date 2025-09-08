import express from "express";
import { startConversation } from "./orchestrator.js";
import { getConversation } from "./db.js";
try {
    const app = express();
    app.use(express.json());
    app.post("/start", async (req, res) => {
        const { userId, message } = req.body;
        if (!userId || !message) {
            return res.status(400).json({ error: "Missing params" });
        }
        res.status(501).json({ error: "Endpoint not implemented for debugging." });
    });
    app.get("/conversation/:id", (req, res) => {
        const conv = getConversation(req.params.id);
        if (!conv) {
            return res.status(404).json({ error: "Not found" });
        }
        res.json(conv);
    });
    app.listen(3000, () => {
        console.log("Server running on http://localhost:3000");
    });
}
catch (error) {
    console.error("An error occurred during server startup:", error);
}
