import { Router } from 'express';
import { prisma } from '../db/client';
import { requireAuth, requireRole } from '../middleware/auth';

const router = Router();
router.use(requireAuth);
router.use(requireRole(['ADMIN']));

router.get('/stats', async (_req, res) => {
  const [patients, appointments, invoices, stocks] = await Promise.all([
    prisma.patient.count(),
    prisma.appointment.count(),
    prisma.invoice.count(),
    prisma.stockItem.count(),
  ]);
  res.json({ patients, appointments, invoices, stocks });
});

router.get('/audit', async (_req, res) => {
  const logs = await prisma.auditLog.findMany({ orderBy: { createdAt: 'desc' }, take: 100 });
  res.json(logs);
});

export default router;
