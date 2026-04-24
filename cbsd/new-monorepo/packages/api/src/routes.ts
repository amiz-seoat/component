import { Router } from "express";
import { getAllPings, incrementPing } from "./services";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ ok: true, service: "api" });
});

router.get("/pings", async (_req, res) => {
  const data = await getAllPings();
  res.json(data);
});

router.post("/pings", async (req, res) => {
  const source = typeof req.body?.source === "string" ? req.body.source : "";
  try {
    await incrementPing(source);
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

export default router;
