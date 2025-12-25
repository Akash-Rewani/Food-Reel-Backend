import express from "express";
import { loginFoodPartner, logoutFoodPartner, registerFoodPartner, } from "../controllers/userController.js";
import { getFoodPartnerById } from "../controllers/foodPartnerController.js";
import { authUserMiddleware } from "../middlewares/authMiddleware.js";

const foodPartnerRoute = express.Router()

foodPartnerRoute.post('/register', registerFoodPartner)
foodPartnerRoute.post('/login', loginFoodPartner)
foodPartnerRoute.post('/logout', logoutFoodPartner)

foodPartnerRoute.get('/partner/:id', authUserMiddleware, getFoodPartnerById)

export default foodPartnerRoute