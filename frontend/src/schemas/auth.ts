import { z } from "zod";

const emailSchema = z.email({ error: "Enter a valid email address." });

export const signInSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, { error: "Enter your password." }),
  rememberMe: z.boolean(),
});

export const signUpSchema = z
  .object({
    name: z.string().trim().min(1, { error: "Enter your name." }),
    email: emailSchema,
    password: z.string().min(8, { error: "Use at least 8 characters." }),
    confirmPassword: z.string().min(8, { error: "Use at least 8 characters." }),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        message: "Passwords do not match.",
        path: ["confirmPassword"],
      });
    }
  });
