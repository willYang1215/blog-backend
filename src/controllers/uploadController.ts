import { Request, Response } from 'express';
import logger from '../config/logger';
import path from 'path';

interface AuthRequest extends Request {
  user?: {
    id: number;
    username: string;
    email: string;
  };
  file?: Express.Multer.File;
}

export const uploadImage = (req: AuthRequest, res: Response): void => {
  try {
    if (!req.file) {
      res.status(400).json({ status: 'error', message: 'No file uploaded' });
      return;
    }

    // Generate file URL
    const fileUrl = `/uploads/${req.file.filename}`;

    res.status(200).json({
      status: 'success',
      message: 'Image uploaded successfully',
      data: {
        imageUrl: fileUrl,
        filename: req.file.filename,
        mimetype: req.file.mimetype,
        size: req.file.size
      }
    });
  } catch (error) {
    logger.error('Error uploading image:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};
