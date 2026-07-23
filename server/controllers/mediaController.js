import multer from 'multer';
import sharp from 'sharp';
import { Media } from '../models/Media.js';

// Setup basic in-memory multer storage
const storage = multer.memoryStorage();
export const uploadMiddleware = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 }, // 8MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  },
}).single('file');

export const uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    // Optimize image converting to WebP on the fly
    const optimizedBuffer = await sharp(req.file.buffer)
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer();

    const media = await Media.create({
      filename: `${Date.now()}-${req.file.originalname.split('.')[0]}.webp`,
      contentType: 'image/webp',
      data: optimizedBuffer,
    });

    res.status(201).json({
      success: true,
      mediaId: media._id,
      url: `/api/v1/media/${media._id}`,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMediaById = async (req, res) => {
  try {
    const media = await Media.findById(req.params.id);
    if (!media) {
      return res.status(404).json({ success: false, message: 'Media not found' });
    }
    res.set('Content-Type', media.contentType);
    res.send(media.data);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
