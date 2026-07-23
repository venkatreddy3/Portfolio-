import express from 'express';
import { submitContactForm, getContacts } from '../controllers/contactController.js';
import rateLimit from 'express-rate-limit';

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 requests per windowMs
  message: { success: false, message: 'Too many contact requests from this IP, please try again after 15 minutes.' },
});

const router = express.Router();

router.route('/').post(contactLimiter, submitContactForm).get(getContacts);

export default router;
