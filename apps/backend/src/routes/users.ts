import { Router } from 'express';
import { prisma } from '../db/client';
import { requireAuth, requireRole } from '../middleware/auth';

const router = Router();
router.use(requireAuth);

router.get('/', requireRole(['ADMIN', 'SECRETAIRE', 'MEDECIN', 'INFIRMIER', 'PHARMACIEN']), async (req, res) => {
  const role = (req.query.role as string | undefined) || undefined;
  const users = await prisma.user.findMany({
    where: role ? { role: role as any } : undefined,
    select: { id: true, email: true, firstName: true, lastName: true, role: true },
  });
  res.json(users);
});

export default router;
