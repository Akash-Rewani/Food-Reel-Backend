import express from "express";
import { userLogin, userLogout, userRegister } from "../controllers/userController.js";

const userRoute = express.Router()

userRoute.post('/register', userRegister)
userRoute.post('/login', userLogin)
userRoute.post('/logout', userLogout)

export default userRoute