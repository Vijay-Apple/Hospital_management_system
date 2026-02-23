const express = require("express");
const router = express.Router();
const { registerUser, loginUser } = require("../controllers/authController");
const { protect, authorizeRoles } = require("../middlewares/authMiddleware");
const { refreshToken } = require("../controllers/authController");

router.get("/dashboard", protect, (req, res) => {
    res.json({
        message: "Welcome to dashboard 🎉",
        user: req.user,
    });
});

router.post("/refresh", refreshToken);
router.post("/register", registerUser);
router.post("/login", loginUser);
module.exports = router;
