import { z } from 'zod';

// Register request schema
export const registerSchema = z.object({
  username: z.string().min(3).max(50),
  email: z.string().email().max(100),
  password: z.string().min(6).max(100)
});

// Login request schema
export const loginSchema = z.object({
  email: z.string().email().max(100),
  password: z.string().min(6).max(100)
});

// Request type definitions
export type RegisterRequest = z.infer<typeof registerSchema>;
export type LoginRequest = z.infer<typeof loginSchema>;