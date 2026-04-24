import cors from "cors";
import express from "express";
import router from "./routes";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", router);

const PORT = 3005;
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}/api`);
});
