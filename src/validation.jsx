
import { z } from "zod";

export const studentSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),

  email: z.string().email("Please enter a valid email"),

  password: z.string().min(8, "Password must be at least 8 characters"),

  age: z.number().min(18, "Age must be at least 18")
});
