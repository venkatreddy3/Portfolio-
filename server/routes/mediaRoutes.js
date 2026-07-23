import express from 'express';
import { uploadMedia, getMediaById, uploadMiddleware } from '../controllers/mediaController.js';

const router = express.Router();

router.post('/upload', uploadMiddleware, uploadMedia);
router.get('/:id', getMediaById);

export default router;
