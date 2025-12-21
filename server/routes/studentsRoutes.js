const express = require("express");
const router = express.Router();

const fetchstudentsController = require("../controllers/fetchstudentsController");

router.get("/students", fetchstudentsController);

module.exports = router;