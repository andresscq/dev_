const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const { createInterest } = require("../controllers/interest.controller");

router.post("/", authMiddleware, createInterest);

module.exports = router;
