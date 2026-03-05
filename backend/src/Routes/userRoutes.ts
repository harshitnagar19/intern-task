import express from "express"

const userRoute = express.Router()

import userControllers from "../Controllers/userControllers"
import { verifyToken } from "../middleware/verifyToken"

userRoute.post("/signup",userControllers.signup)
userRoute.post("/login",userControllers.login)
userRoute.post("/forget-password",userControllers.forgetPassword)
userRoute.get('/user-detail',verifyToken,userControllers.getUserDetail)

export default userRoute; 