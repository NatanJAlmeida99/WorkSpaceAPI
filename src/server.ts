import express, { type Request, type Response } from "express";
import { roomRoutes } from "./routes/room.routes.js";
const PORT = 3000;
const app = express();
app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "OK" });
});

app.use("/rooms", roomRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
