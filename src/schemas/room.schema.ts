import { z } from "zod";

export const createRoomSchema = z.object({
  name: z.string().trim().min(3, "O nome deve ter no mínimo 3 caracteres"),
  capacity: z
    .number()
    .int("A capacidade deve ser um número inteiro")
    .positive("A capacidade deve ser no mínimo 1"),
  pricePerHour: z.number().positive("O preço por hora deve ser maior que zero"),
  resources: z
    .array(z.string().trim().min(1, "O recurso não pode ser vazio"))
    .default([]),
});

export type CreateRoomInput = z.infer<typeof createRoomSchema>;
