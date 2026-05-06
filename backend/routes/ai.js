import express from 'express';
import { chat, planner } from '../controllers/aiController.js';

const router = express.Router();

router.post('/chat', chat);
router.post('/planner', planner);

export default router;


