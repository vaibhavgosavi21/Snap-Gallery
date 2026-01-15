import asyncHandler from 'express-async-handler';
import Photo from '../models/Photo.js';

// @desc    Get all photos
// @route   GET /api/photos
// @access  Public
const getPhotos = asyncHandler(async (req, res) => {
    const photos = await Photo.find({}).populate('photographer', 'name email');
    res.json(photos);
});

// @desc    Create a photo
// @route   POST /api/photos
// @access  Private
const createPhoto = asyncHandler(async (req, res) => {
    const { title, description, category, url } = req.body;

    const photo = new Photo({
        title,
        description,
        category,
        url,
        photographer: req.user._id
    });

    const createdPhoto = await photo.save();
    res.status(201).json(createdPhoto);
});

// @desc    Update photo status
// @route   PUT /api/photos/:id/status
// @access  Private/Admin
const updatePhotoStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;
    const photo = await Photo.findById(req.params.id);

    if (photo) {
        photo.status = status;
        const updatedPhoto = await photo.save();
        res.json(updatedPhoto);
    } else {
        res.status(404);
        throw new Error('Photo not found');
    }
});

// @desc    Delete photo
// @route   DELETE /api/photos/:id
// @access  Private
const deletePhoto = asyncHandler(async (req, res) => {
    const photo = await Photo.findById(req.params.id);

    if (photo) {
        // Check if user is owner or admin
        if (photo.photographer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            res.status(401);
            throw new Error('Not authorized');
        }
        await photo.deleteOne();
        res.json({ message: 'Photo removed' });
    } else {
        res.status(404);
        throw new Error('Photo not found');
    }
});

export { getPhotos, createPhoto, updatePhotoStatus, deletePhoto };
