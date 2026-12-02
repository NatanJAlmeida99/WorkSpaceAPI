import { Router, type Request, type Response } from "express";
import {
  createRoomSchema,
  type CreateRoomInput,
} from "../schemas/room.schema.js";
import { validateBody } from "../middlewares/validate.middleware.js";
import { randomUUID } from "node:crypto";

interface Room extends CreateRoomInput {
  id: string;
}

export const rooms: Room[] = [];
export const roomRoutes = Router();
roomRoutes.post(
  "/",
  validateBody(createRoomSchema),
  (req: Request, res: Response) => {
    const roomData = req.body as CreateRoomInput;

    const newRoom: Room = {
      id: randomUUID(),
      ...roomData,
    };
    rooms.push(newRoom);
    return res.status(201).json(newRoom);
  },
);

roomRoutes.get("/", (_req: Request, res: Response) => {
  return res.status(200).json({ rooms });
});
