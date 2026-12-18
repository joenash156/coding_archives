import { z } from "zod";

export const paymentSchema = z.object({
  email: z
    .email("Invalid email address")
    .trim()
    .transform(email => email.toLowerCase()),

  amount: z
    .coerce
    .number()
    .min(1, "Amount must be greater than zero")
});