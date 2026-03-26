import express from "express";
import { signUp, signIn, signOut, sendOtp, verifyOtp, resetPassword, googleAuth } from "../controllers/auth.controller.js";

const authRouter=express.Router();
//signin
authRouter.post('/signup',signUp);
//signin
authRouter.post('/signin',signIn);
//signout
authRouter.get('/signout',signOut);
//sendotp
authRouter.post('/send-otp',sendOtp);
//verifyotp
authRouter.post('/verify-otp',verifyOtp);
//resetpassword
authRouter.post('/reset-password',resetPassword);
//googleauth
authRouter.post('/google-auth',googleAuth);

export default authRouter;
