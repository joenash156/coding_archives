import { z } from "zod";

const userBaseValidator = {
  name: z
    .string()
    .trim(),

  email: z
    .email("Invalid email address")
    .trim()
    .transform(email => email.toLowerCase()),
}

export const createUserValidator = z.object({
  ...userBaseValidator
})

export const updateUserValidator = z.object(
  userBaseValidator
).partial()