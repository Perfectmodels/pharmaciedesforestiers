import { Router } from 'express';
import { prisma } from '../db/client';
import { requireAuth, requireRole } from '../middleware/auth';

const router = Router();
router.use(requireAuth);

router.get('/', requireRole(['ADMIN', 'MEDECIN', 'INFIRMIER', 'SECRETAIRE']), async (_req, res) => {
  const items = await prisma.appointment.findMany();
  res.json(items);
});

router.post('/', requireRole(['ADMIN', 'SECRETAIRE', 'MEDECIN']), async (req, res) => {
  const { patientId, doctorId, start, end } = req.body ?? {};
  if (!patientId || !doctorId || !start || !end) return res.status(400).json({ error: 'Missing fields' });
  const created = await prisma.appointment.create({ data: { patientId, doctorId, start: new Date(start), end: new Date(end) } });
  res.json(created);
});

export default router;
