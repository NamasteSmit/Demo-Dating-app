const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure upload folder exists
const uploadDir = path.join(__dirname, "..", "uploads", "users");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadDir),
  filename: (_, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});

const uploadPhotos = upload.array("photos", 6);

const handleMultiUpload = (req, res, next) => {
  req.photoUrls = (req.files || []).map((file) => ({
    url: `/uploads/users/${file.filename}`,
    verified: false,
    isPrimary: false,
  }));
  next();
};
// Selfie storage - save to disk
const selfieDir = path.join(__dirname, "..", "uploads", "selfies");
if (!fs.existsSync(selfieDir)) {
fs.mkdirSync(uploadDir, { recursive: true });

}

const selfieStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, selfieDir);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + ext);
  }
});

const uploadSelfie = multer({
  storage: selfieStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ["image/png", "image/jpeg", "image/jpg"];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only PNG/JPG allowed"));
    }
  }
});

module.exports = { uploadPhotos, handleMultiUpload, uploadSelfie };
