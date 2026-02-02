import express from 'express';
import { getUserProfile, updateUserProfile } from '../controllers/userController';
import { protect } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { updateUserProfileSchema } from '../schemas/userSchema';

const router: express.Router = express.Router();

// Protected routes
router.use(protect);

// Get user profile
router.get('/profile', getUserProfile);

// Update user profile
router.put('/profile', validate(updateUserProfileSchema), updateUserProfile);

export default router;