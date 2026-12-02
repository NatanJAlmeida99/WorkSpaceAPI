import { type Request, type Response, type NextFunction } from "express";
import { type ZodType, z } from "zod";

export const validateBody = (schema: ZodType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Dados inválidos",
        errors: z.flattenError(result.error).fieldErrors,
      });
    }

    req.body = result.data;
    return next();
  };
};
