const express = require('express');
const authRouter = express.Router();
const authRController = require("../controllers/authController")

authRouter.get("/login", authRController.getLogin);
authRouter.post("/login", authRController.postLogin);
authRouter.post("/logout", authRController.postLogout);
authRouter.get("/signup", authRController.getSignup);
authRouter.post("/signup", authRController.postSignup);
exports.authRouter = authRouter