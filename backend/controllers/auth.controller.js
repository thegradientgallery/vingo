import User from "../models/user.model.js"
import bcrypt from "bcrypt";
import genToken from "../utils/token.js";
import { sendOtpMail } from "../utils/mail.js";


export const signUp=async (req,res)=>{
try {
   const {fullName,email,password,mobile,role}=req.body;

   if(!fullName||!email||!password||!mobile||!role){
    return res.status(400).json({
      message:"All Fields Are Required"
    });
   }
   let user=await User.findOne({email});
if(user){
  return res.status(400).json({
    message:"User Already Exists Plz Login"
  });
}

if(password.length<6){
  return res.status(400).json({message:"Password must be at least 6 characters long"})
};

if(mobile.length<10){
  return res.status(400).json({message:"Mobile Number must be at least 10 digits"})
};

 const hashedPassword=await bcrypt.hash(password,10);

 user=await User.create({
  fullName,
  email,
  role,
  mobile,
  password:hashedPassword,
 })

 const token =await genToken(user._id);

 res.cookie("token",token,{
  secure:false,
  sameSite:"strict",
  maxAge:7*24*60*60*1000,
  httpOnly:true
 });

 return res.status(201).json(user);

} catch (error) {
  return res.status(500).json(`sign up error ${error}`);
}
};

export const signIn=async (req,res)=>{
try {
   const {email,password}=req.body;
   if(!email||!password){
    return res.status(400).json({
      message:"All Fields Are Required"
    });
   };
   const user=await User.findOne({email});
if(!user){
  return res.status(400).json({
    message:"User Not Exists Plz SignUp"
  });
}
const isMatch =await bcrypt.compare(password, user.password);

  if(!isMatch){
    return res.status(400).json({
      message:"Invalid Password"
    });
  };



 const token =await genToken(user._id);

 res.cookie("token",token,{
  secure:false,
  sameSite:"strict",
  maxAge:7*24*60*60*1000,
  httpOnly:true
 });

 return res.status(200).json({
  message:"Login Successfully",
  user
 });

} catch (error) {
  return res.status(500).json(`sign In error ${error}`);
}
};

export const signOut=async(req,res)=>{
  try{
    res.clearCookie("token");
   return res.status(200).json({message:"Log Out Successfully"});
  }catch(error){
    return res.status(500).json(`sign Out error ${error}`);
  
  };
};

export const sendOtp=async(req,res)=>{
  try {
    const {email}=req.body;
    const user=await User.findOne({email});
    if(!user){
      return res.status(400).json({message:"User does not exists"});
    }
    const otp=Math.floor(1000+Math.random()*9000).toString();
    user.resetOtp=otp;
    user.otpExpires=Date.now()+300000;
    user.isOtpVerified=false;
    await user.save();
    await sendOtpMail(email,otp);
    return res.status(200).json({message:"Otp Sent Successfully"});


  } catch (error) {
    console.log(error,"error in sending otp");
    return res.status(500).json({message:"Error sending OTP. Please check email configuration."});
  }
}

export const verifyOtp=async(req,res)=>{

  try {
    const{email,otp}=req.body;
    const user=await User.findOne({email});
    if(!user||user.resetOtp!==otp||user.otpExpires<Date.now()){
      return res.status(400).json({message:"Invalid Otp or Otp Expired"});

    }

   user.isOtpVerified=true;
   user.resetOtp=undefined;
   user.otpExpires=undefined;
   await user.save();
  return res.status(200).json({message:"Otp Verified Successfully"});



  } catch (error) {
    return res.status(500).json(`error in verifying otp ${error}`);
  }
};


export const resetPassword=async(req,res)=>{
  try {
    const{email,newPassword}=req.body; 
    const user=await User.findOne({email});
 if(!user||!user.isOtpVerified){
   return res.status(400).json({message:"User does not exists"});

 }
 const hashPassword=await bcrypt.hash(newPassword,10);
    user.password=hashPassword;
    user.isOtpVerified=false;
  await user.save();
  return res.status(200).json({message:"Password Reset Successfully"});
 
    
  } catch (error) {
    return res.status(500).json(`error in resetting password ${error}`);
  }
};

export const googleAuth=async(req,res)=>{
 try {
   const{fullName,email,role,mobile}=req.body;
   let user=await User.findOne({email});
   if(!user){
    user=await User.create({
      fullName,
      email,
      role,
      mobile
    });
   }

   const token =await genToken(user._id);
   res.cookie("token",token,{
    secure:false,
    sameSite:"strict",
    maxAge:7*24*60*60*1000,
    httpOnly:true
   });
   return res.status(200).json({
     user
   });
 } catch (error) {
  return res.status(500).json(`error in google auth ${error}`);
 }
}
