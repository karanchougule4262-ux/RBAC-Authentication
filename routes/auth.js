const express = require("express");
const router = express.Router();

const { login, register } = require("../controller/auth");
const { loginValidator } = require("../validators/auth");

const validateInput = require("../validators/validateInput");

router.post("/register", register);

router.post("/login", loginValidator, validateInput, login);

module.exports = router;