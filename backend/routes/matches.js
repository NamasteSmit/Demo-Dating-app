const router = require("express").Router();
const { protect } = require("../middleware/auth.middleware");
const { likeUser } = require("../controllers/match.controller");

router.post("/like", protect, likeUser);

module.exports = router;
