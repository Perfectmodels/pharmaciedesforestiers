import { Router } from 'express';
import auth from './auth';
import patients from './patients';
import appointments from './appointments';
import invoices from './invoices';
import stocks from './stocks';
import admin from './admin';

const router = Router();

router.use('/auth', auth);
router.use('/patients', patients);
router.use('/appointments', appointments);
router.use('/invoices', invoices);
router.use('/stocks', stocks);
router.use('/admin', admin);

export default router;
