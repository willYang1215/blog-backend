import { z } from 'zod';

// Update user profile request schema
export const updateUserProfileSchema = z.object({
  username: z.string().min(3).max(50).optional(),
  bio: z.string().optional(),
  password: z.string().min(6).max(100).optional()
});

// Request type definition
export type UpdateUserProfileRequest = z.infer<typeof updateUserProfileSchema>;