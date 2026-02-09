const { Router } = require('express');
const { protect, adminOnly } = require('../middleware/auth.middleware');
const {
  getPendingVerifications,
  verifySelfie,
  getUserVerificationStatus
} = require('../controllers/admin.controller');

const router = Router();

// Admin-only routes (should add admin check middleware in production)
router.get('/pending-verifications', protect,adminOnly, getPendingVerifications);
router.put('/verify-selfie/:userId', protect,adminOnly, verifySelfie);
router.get('/user-verification/:userId', protect,adminOnly, getUserVerificationStatus);

module.exports = router;
