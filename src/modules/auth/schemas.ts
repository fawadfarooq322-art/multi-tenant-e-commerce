import { z } from "zod";

export const registerSchema = z
  .object({
    username: z
      .string()
      .min(3, {
        message: "Username must be at least 3 characters",
      })
      .max(63, {
        message: "Username must be less than 63 characters",
      })
      .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/, {
        message:
          "Username can only contain lowercase letters, numbers, and hyphens. It must start and end with a letter or number.",
      })
      .refine((value) => !value.includes("--"), {
        message: "Username cannot contain consecutive hyphens",
      })
      .transform((value) => value.toLowerCase().trim()),
    email: z.string().email({
      message: "Invalid email address",
    }),
    password: z.string().min(6, {
      message: "Password must be at least 6 characters",
    }),
    confirmPassword: z.string().min(6, {
      message: "Password must be at least 6 characters",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const buyerRegisterSchema = z
  .object({
    email: z.string().email({
      message: "Invalid email address",
    }),
    password: z.string().min(6, {
      message: "Password must be at least 6 characters",
    }),
    confirmPassword: z.string().min(6, {
      message: "Password must be at least 6 characters",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.string().email({
    message: "Invalid email address",
  }),
  password: z.string(),
});
