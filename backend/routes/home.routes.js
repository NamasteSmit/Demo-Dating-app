const router = require("express").Router();
const { protect } = require("../middleware/auth.middleware");
const { getHomeProfiles } = require("../controllers/home.controller");
const { updateLocation } = require("../controllers/user.controller");

router.get("/profiles", protect, getHomeProfiles);
router.put("/auth/location", protect, updateLocation);
module.exports = router;
