const express = require("express");
const passport = require("../utils/passportSetup");
const { handleOAuthSuccess } = require("../controllers/authController");

const { verifyToken } = require("../utils/jwtUtils");

const router = express.Router();

router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  handleOAuthSuccess
);

router.get("/verify", (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token)
    return res
      .status(401)
      .json({ success: "false", message: "No token provided!!" });

  try {
    const decoded = verifyToken(token);
    res.json({ success: "true", user: decoded });
  } catch (err) {
    res.status(401).json({ success: "false", message: "Invalid Token" });
  }
});

module.exports = router;
