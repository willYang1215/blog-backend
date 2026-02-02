import express from 'express';
import { register, login } from '../controllers/authController';
import { validate } from '../middlewares/validate';
import { registerSchema, loginSchema } from '../schemas/authSchema';

const router: express.Router = express.Router();

// Register route
router.post('/register', validate(registerSchema), register);

// Login route
router.post('/login', validate(loginSchema), login);

export default router;