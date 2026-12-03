import { Router, type Request, type Response } from "express";
import {
  registerUserSchema,
  loginUserSchema,
  type RegisterUserInput,
  type LoginUserInput,
} from "../schemas/user.schema.js";
import { validateBody } from "../middlewares/validate.middleware.js";
import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

interface User extends RegisterUserInput {
  id: string;
}

export const users: User[] = [];
const JWT_SECRET = "segredo-temporario-so-para-estudo";

export const authRoutes = Router();
authRoutes.post(
  "/register",
  validateBody(registerUserSchema),
  async (req: Request, res: Response) => {
    const userData = req.body as RegisterUserInput;
    const userExists = users.some((user) => user.email === userData.email);

    if (userExists) {
      return res.status(409).json({ message: "Usuário já cadastrado" });
    }

    const newUser: User = {
      ...userData,
      id: randomUUID(),
      password: await bcrypt.hash(userData.password, 10),
    };

    users.push(newUser);
    const { password: _password, ...userWithoutPassword } = newUser;
    return res.status(201).json({ user: userWithoutPassword });
  },
);

authRoutes.post(
  "/login",
  validateBody(loginUserSchema),
  async (req: Request, res: Response) => {
    const loginData = req.body as LoginUserInput;
    const user = users.find((u) => u.email === loginData.email);

    if (!user) {
      return res.status(401).json({ message: "Credenciais inválidas" });
    }

    const passwordMatch = await bcrypt.compare(
      loginData.password,
      user.password,
    );

    if (!passwordMatch) {
      return res.status(401).json({ message: "Credenciais inválidas" });
    }

    const token = jwt.sign({ role: user.role }, JWT_SECRET, {
      subject: user.id,
      expiresIn: "1d",
    });

    return res.status(200).json({ token });
  },
);
