import express from 'express';
const router = express.Router();

// Temp stubs
import { register, login, googleOAuth } from '../controllers/authController.js';

router.post('/register', register);
router.post('/login', login);
router.get('/google/callback', googleOAuth);

export default router;


