import express from 'express';
import { getBlogs, getBlogBySlug, createBlog, updateBlog, deleteBlog } from '../controllers/blogController.js';

const router = express.Router();

router.route('/').get(getBlogs).post(createBlog);
router.route('/slug/:slug').get(getBlogBySlug);
router.route('/:id').put(updateBlog).delete(deleteBlog);

export default router;
