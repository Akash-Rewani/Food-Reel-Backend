import express from 'express'
import dotenv from 'dotenv/config'
import { dbConnect } from './src/config/db.js'
import userRoute from './src/routes/userRoute.js'
import cookieParser from 'cookie-parser'
import foodPartnerRoute from './src/routes/foodPartnerRoute.js'
import foodRoute from './src/routes/foodRoute.js'
import cors from 'cors'
const app = express()


const port =  process.env.PORT

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json())
app.use(cookieParser())
app.use('/user', userRoute)
app.use('/foodpartner', foodPartnerRoute)
app.use('/food', foodRoute)


dbConnect()
app.listen(port,()=>{
    console.log(`Server is rinning at port ${port}`);

})