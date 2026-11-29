import express from "express";
import { register, login, isAuth, logout } from "../controllers/userController.js";
import authUser from "../middlewares/authUser.js";


const userRouter = express.Router();

//add the controller func (register, login) in userRoute
userRouter.post('/register', register)
userRouter.post('/login', login)
userRouter.get('/is-auth',authUser, isAuth) //middleware authUser is executed before controller func isAuth
userRouter.get('/logout',authUser, logout)
export default userRouter