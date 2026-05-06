import express from 'express';
const router = express.Router();

router.get('/users', (req, res) => res.json({ message: 'Admin users list stub' }));

export default router;

