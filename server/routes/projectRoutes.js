import express from 'express';
import {
  getProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';

const router = express.Router();

router.route('/').get(getProjects).post(createProject);
router.route('/slug/:slug').get(getProjectBySlug);
router.route('/:id').put(updateProject).delete(deleteProject);

export default router;
