import express from 'express'
import { authFoodPartnerMiddleware, authUserMiddleware } from '../middlewares/authMiddleware.js'
import { createFood, getFoodItems, getSaveFood, likeFood, saveFood } from '../controllers/foodController.js'
import multer from 'multer'

const upload = multer({
    storage: multer.memoryStorage(),
})



const foodRoute = express.Router()




foodRoute.post('/create', authFoodPartnerMiddleware, upload.single("video"), createFood)
foodRoute.get('/getAll', authUserMiddleware, getFoodItems)


foodRoute.post('/like', authUserMiddleware, likeFood)
foodRoute.post('/save', authUserMiddleware, saveFood)
foodRoute.get('/save', authUserMiddleware, getSaveFood)



export default foodRoute