// /api/contact

import { Router } from 'express';
import { sendContactmail } from '../controllers/contactController';
const router = Router();

router.post('/', sendContactmail);


export default router;
