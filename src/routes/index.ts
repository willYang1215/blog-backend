import express from 'express';
import authRoutes from './auth';
import userRoutes from './user';
import postRoutes from './post';
import uploadRoutes from './upload';

const router: express.Router = express.Router();

// Auth routes
router.use('/auth', authRoutes);

// User routes
router.use('/users', userRoutes);

// Post routes
router.use('/posts', postRoutes);

// Upload routes
router.use('/upload', uploadRoutes);

export default router;