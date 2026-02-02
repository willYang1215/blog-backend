import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import logger from '../config/logger';
import { User } from '../models';

interface AuthRequest extends Request {
  user?: {
    id: number;
    username: string;
    email: string;
  };
}

interface UpdateProfileRequest extends AuthRequest {
  body: {
    username?: string;
    bio?: string;
    password?: string;
  };
}

export const getUserProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;

    // Find user by ID
    const user = await User.findByPk(userId, {
      attributes: ['id', 'username', 'email', 'avatar', 'bio', 'createdAt', 'updatedAt']
    });

    if (!user) {
      res.status(404).json({ status: 'error', message: 'User not found' });
      return;
    }

    res.status(200).json({
      status: 'success',
      message: 'User profile retrieved successfully',
      data: { user }
    });
  } catch (error) {
    logger.error('Error getting user profile:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

export const updateUserProfile = async (req: UpdateProfileRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const { username, bio, password } = req.body;

    // Find user by ID
    const user = await User.findByPk(userId);

    if (!user) {
      res.status(404).json({ status: 'error', message: 'User not found' });
      return;
    }

    // Check if username is already taken by another user
    if (username && username !== user.username) {
      const existingUser = await User.findOne({ where: { username } });
      if (existingUser) {
        res.status(400).json({ status: 'error', message: 'Username already taken' });
        return;
      }
      user.username = username;
    }

    // Update bio if provided
    if (bio !== undefined) {
      user.bio = bio;
    }

    // Update password if provided
    if (password) {
      const salt = bcrypt.genSaltSync(10);
      const hashedPassword = bcrypt.hashSync(password, salt);
      user.password = hashedPassword;
    }

    // Save changes
    await user.save();

    // Return updated user profile
    res.status(200).json({
      status: 'success',
      message: 'User profile updated successfully',
      data: {
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          avatar: user.avatar,
          bio: user.bio
        }
      }
    });
  } catch (error) {
    logger.error('Error updating user profile:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};
