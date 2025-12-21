const express = require("express");
const router = express.Router();
const { registerController, loginController,logoutController } = require("../controllers/adminauthController");

router.post("/admin/auth/register", registerController);
router.post("/admin/auth/login", loginController);
router.post("/admin/auth/logout", logoutController);

module.exports = router;