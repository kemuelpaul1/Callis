import { z } from "zod";
import { ROLES } from "./constants";

export const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  confirmPassword: z.string().min(8),

  profileUrl: z.string().optional(),
  name: z.string().min(1),

  role: z.string().refine((value) => ROLES.some((role) => role.id === value), {
    message: "Invalid role selection",
    path: ["role"],
  }),
});

export const RegisterStep1Schema = RegisterSchema.pick({
  email: true,
  password: true,
  confirmPassword: true,
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export const RegisterStep2Schema = RegisterSchema.pick({
  name: true,
  profileUrl: true,
});

export const RegisterStep3Schema = RegisterSchema.pick({
  role: true,
});

export type RegisterInput = z.infer<typeof RegisterSchema>;
