import { z } from "zod";
import { KTPriority } from "./enum";

export const assistantResValidation = z.object({
  prompt: z
    .string({
      required_error: "Prompt is required",
      invalid_type_error: "Prompt must be a string",
    })
    .min(1, "Prompt cannot be empty"),
});

export const userRegisterValidation = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  username: z.string().min(2).optional(),
});

export const updateTokenValidation = z.object({
  token: z.number().min(1, "Token is required"),
});
