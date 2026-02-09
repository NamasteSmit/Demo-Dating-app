const { Router } = require('express');
const { protect } = require('../middleware/auth.middleware');
const {uploadPhotos, handleMultiUpload,uploadSelfie } = require("../middleware/upload.middleware");
const { createUser, getProfile, updateProfile, uploadPhotosController,updatePrivacySettings,verifySelfieLive ,getNearbyUsers,getUserById, passUser,deleteMyAccount} = require('../controllers/user.controller');
const upload = require("../middleware/upload");
const router = Router();

router.post("/user", protect, createUser);
router.get("/me", protect, getProfile);

// ✅ NEW ROUTE get user by id
router.get("/:id", protect, getUserById);

router.put(
  "/update",
  protect,
  uploadPhotos,
  handleMultiUpload,
  updateProfile
);

router.post(
  "/upload-photos",
  protect,
  uploadPhotos,
  handleMultiUpload,
  uploadPhotosController
);

router.put("/privacy", protect, updatePrivacySettings);

router.post(
  "/verify-live-selfie",
  protect,
  uploadSelfie.array("selfies", 4),
  verifySelfieLive
);

router.get("/profiles", protect, getNearbyUsers);
router.post("/pass", protect, passUser);
router.delete("/delete", protect, deleteMyAccount);
module.exports = router;    
