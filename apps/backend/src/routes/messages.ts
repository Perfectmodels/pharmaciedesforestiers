import { Router } from 'express';
import { prisma } from '../db/client';
import { requireAuth } from '../middleware/auth';

const router = Router();
router.use(requireAuth);

router.get('/inbox', async (req, res) => {
  const userId = (req as any).user?.sub as string;
  const messages = await prisma.message.findMany({ where: { receiverId: userId }, orderBy: { createdAt: 'desc' } });
  res.json(messages);
});

router.get('/sent', async (req, res) => {
  const userId = (req as any).user?.sub as string;
  const messages = await prisma.message.findMany({ where: { senderId: userId }, orderBy: { createdAt: 'desc' } });
  res.json(messages);
});

router.post('/', async (req, res) => {
  const senderId = (req as any).user?.sub as string;
  const { receiverId, content } = req.body ?? {};
  if (!receiverId || !content) return res.status(400).json({ error: 'Missing fields' });
  const msg = await prisma.message.create({ data: { senderId, receiverId, content } });
  res.json(msg);
});

export default router;
