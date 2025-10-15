import { Router } from 'express';
import { prisma } from '../db/client';
import { requireAuth, requireRole } from '../middleware/auth';

const router = Router();
router.use(requireAuth);

router.get('/', requireRole(['ADMIN', 'PHARMACIEN', 'INFIRMIER']), async (_req, res) => {
  const items = await prisma.stockItem.findMany();
  res.json(items);
});

router.post('/', requireRole(['ADMIN', 'PHARMACIEN']), async (req, res) => {
  const { name, sku, quantity, unitPrice, threshold } = req.body ?? {};
  if (!name || !sku) return res.status(400).json({ error: 'Missing fields' });
  const created = await prisma.stockItem.create({ data: { name, sku, quantity: quantity ?? 0, unitPrice: unitPrice ?? 0, threshold: threshold ?? 10 } });
  res.json(created);
});

export default router;
