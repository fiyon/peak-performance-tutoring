const express = require("express");
const router = express.Router();
const registerStudentsController = require("../controllers/registerStudentsController");

router.post("/register-students", registerStudentsController);

module.exports = router;