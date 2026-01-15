import express from 'express';
import { getPhotos, createPhoto, updatePhotoStatus, deletePhoto } from '../controllers/photoController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .get(getPhotos)
    .post(protect, createPhoto);

router.route('/:id/status')
    .put(protect, admin, updatePhotoStatus);

router.route('/:id')
    .delete(protect, deletePhoto);

export default router;
