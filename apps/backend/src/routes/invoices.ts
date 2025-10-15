import { Router } from 'express';
import { prisma } from '../db/client';
import { requireAuth, requireRole } from '../middleware/auth';

const router = Router();
router.use(requireAuth);

router.get('/', requireRole(['ADMIN', 'SECRETAIRE']), async (_req, res) => {
  const invoices = await prisma.invoice.findMany();
  res.json(invoices);
});

router.post('/', requireRole(['ADMIN', 'SECRETAIRE']), async (req, res) => {
  const { patientId, totalAmount, method } = req.body ?? {};
  if (!patientId || typeof totalAmount !== 'number' || !method) return res.status(400).json({ error: 'Missing fields' });
  const created = await prisma.invoice.create({ data: { patientId, totalAmount, method } });
  res.json(created);
});

export default router;
