import express from 'express';
import { 
  register, 
  login, 
  getMe, 
  updateProfile, 
  changePassword, 
  logout 
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { 
  validateRegister, 
  validateLogin, 
  validateUpdateProfile, 
  validateChangePassword 
} from '../middleware/validateMiddleware.js';
import { uploadBusinessLicense, uploadProfileImage } from '../utils/uploadUtils.js';

const router = express.Router();

// Public routes
router.post('/register', uploadBusinessLicense, validateRegister, register);
router.post('/login', validateLogin, login);

// Protected routes
router.get('/me', protect, getMe);
router.put('/profile', protect, uploadProfileImage, validateUpdateProfile, updateProfile);
router.put('/change-password', protect, validateChangePassword, changePassword);
router.post('/logout', protect, logout);

export default router;