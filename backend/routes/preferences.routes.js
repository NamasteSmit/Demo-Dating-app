const { Router } = require("express");
const { protect } = require("../middleware/auth.middleware");
const { savePreferences,getPreferences } = require("../controllers/preference.controller");

const router = Router();

router.put("/preferences", protect, savePreferences);
router.get("/preferencesGet", protect, getPreferences);

module.exports = router;
