import { z } from 'zod';

// Create post request schema
export const createPostSchema = z.object({
  title: z.string().min(1).max(100),
  content: z.string().min(1),
  image: z.string().optional()
});

// Update post request schema
export const updatePostSchema = z.object({
  title: z.string().min(1).max(100).optional(),
  content: z.string().min(1).optional(),
  image: z.string().optional()
});

// Request type definitions
export type CreatePostRequest = z.infer<typeof createPostSchema>;
export type UpdatePostRequest = z.infer<typeof updatePostSchema>;