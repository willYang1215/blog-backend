import express from 'express';
import upload from '../config/upload';
import { uploadImage } from '../controllers/uploadController';
import { protect } from '../middlewares/auth';

const router: express.Router = express.Router();

// Protected routes
router.use(protect);

// Upload image route
router.post('/image', upload.single('image'), uploadImage);

export default router;