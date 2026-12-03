import express, { type Request, type Response } from "express";
import { roomRoutes } from "./routes/room.routes.js";
import { authRoutes } from "./routes/auth.routes.js";
import cors from "cors";

const PORT = 3000;
const app = express();
app.use(
  cors({
    origin: "*",
  }),
);
app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "OK" });
});

app.use("/rooms", roomRoutes);
app.use("/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
