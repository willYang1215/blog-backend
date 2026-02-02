import { Request, Response, NextFunction } from 'express';
import { z, ZodSchema } from 'zod';

interface RequestWithBody<T> extends Request {
  body: T;
}

export const validate = <T>(schema: ZodSchema<T>) => {
  return (req: RequestWithBody<T>, res: Response, next: NextFunction): void => {
    try {
      // Validate request body
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Extract error messages
        const errorMessages = error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message
        }));

        res.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: errorMessages
        });
      } else {
        res.status(500).json({
          status: 'error',
          message: 'Internal server error'
        });
      }
    }
  };
};