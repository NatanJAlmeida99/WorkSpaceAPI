import { z } from "zod";
const emailSchema = z.email("Email inválido")

export const registerUserSchema = z.object({
  name: z.string().trim().min(3, "O nome deve ter no mínimo 3 caracteres"),
  email: emailSchema,
  password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres"),
  role: z.enum(["ADMIN", "MEMBER"]).default("MEMBER"),
});

export const loginUserSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "A senha é obrigatória"),
});

export type RegisterUserInput = z.infer<typeof registerUserSchema>;
export type LoginUserInput = z.infer<typeof loginUserSchema>;
