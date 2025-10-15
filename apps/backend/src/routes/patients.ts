import { Router } from 'express';
import { prisma } from '../db/client';
import { requireAuth, requireRole } from '../middleware/auth';
import { encryptString, decryptString } from '../lib/crypto';

const router = Router();

router.use(requireAuth);

router.get('/', requireRole(['ADMIN', 'MEDECIN', 'INFIRMIER', 'SECRETAIRE']), async (_req, res) => {
  const patients = await prisma.patient.findMany({ include: { user: true } });
  res.json(patients);
});

router.post('/', requireRole(['ADMIN', 'MEDECIN', 'INFIRMIER', 'SECRETAIRE']), async (req, res) => {
  const { firstName, lastName, email, birthDate, bloodGroup, allergies, medicalHistory } = req.body ?? {};
  if (!firstName || !lastName) return res.status(400).json({ error: 'Missing name' });
  const user = email ? await prisma.user.upsert({
    where: { email },
    update: { firstName, lastName },
    create: { email, firstName, lastName, passwordHash: '!', role: 'PATIENT' },
  }) : undefined;
  const patient = await prisma.patient.create({
    data: {
      userId: user?.id,
      birthDate: birthDate ? new Date(birthDate) : undefined,
      bloodGroup,
      allergies,
      medicalHistory: medicalHistory ? encryptString(medicalHistory) : undefined,
    },
  });
  res.json(patient);
});

router.get('/:id', requireRole(['ADMIN', 'MEDECIN', 'INFIRMIER']), async (req, res) => {
  const patient = await prisma.patient.findUnique({ where: { id: req.params.id } });
  if (!patient) return res.status(404).json({ error: 'Not found' });
  const decrypted = patient.medicalHistory ? { ...patient, medicalHistory: decryptString(patient.medicalHistory) } : patient;
  res.json(decrypted);
});

export default router;
