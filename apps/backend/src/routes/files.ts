import { Router } from 'express';
import multer from 'multer';
import type { Request } from 'express';
import { requireAuth, requireRole } from '../middleware/auth';
import { uploadPatientFile, createSignedUrl, listPatientFiles } from '../services/storage';

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 50 * 1024 * 1024 } });

router.use(requireAuth);

router.post('/patient/:patientId', requireRole(['ADMIN', 'MEDECIN', 'INFIRMIER']), upload.single('file'), async (req: Request, res) => {
  const patientId = req.params.patientId;
  const file = (req as any).file as Express.Multer.File | undefined;
  if (!file) return res.status(400).json({ error: 'No file' });
  try {
    const path = await uploadPatientFile(patientId, file.originalname, file.buffer, file.mimetype);
    const url = await createSignedUrl(path, 3600);
    res.json({ path, url });
  } catch (e: any) {
    res.status(500).json({ error: e.message || 'Upload failed' });
  }
});

router.get('/patient/:patientId', requireRole(['ADMIN', 'MEDECIN', 'INFIRMIER', 'SECRETAIRE']), async (req, res) => {
  try {
    const items = await listPatientFiles(req.params.patientId);
    res.json(items);
  } catch (e: any) {
    res.status(500).json({ error: e.message || 'List failed' });
  }
});

export default router;
