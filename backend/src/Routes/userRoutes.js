import signup from "../Controller/SignupController.js"
import login from "../Controller/loginController.js"
import { logout } from "../Controller/logoutController.js"
import getInfo from "../Controller/getUserInfoController.js"
import protect from "../Middlewares/validateRequest.js"
import express from "express"

const router = express.Router()

router.post("/signup", signup)
router.post("/login", login)
router.post("/logout", logout)
router.get("/me", protect, getInfo)

export default router