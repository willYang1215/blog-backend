import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import config from '../config';
import User from '../models/User';

interface AuthRequest extends Request {
  user?: any;
}

export const protect = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  let token: string | undefined;

  // Check if authorization header exists
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    res.status(401).json({ status: 'error', message: 'Access denied. No token provided.' });
    return;
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, config.jwt.secret) as any;
    
    // Get user from database
    const user = await User.findByPk(decoded.id);
    
    if (!user) {
      res.status(401).json({ status: 'error', message: 'User not found.' });
      return;
    }

    // Attach user to request object
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ status: 'error', message: 'Invalid or expired token.' });
  }
};