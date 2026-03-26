import mongoose, { mongo } from "mongoose";
import { timeStamp } from "node:console";
import { type } from "node:os";

//fullName,email,password,mobile,role[boy,user,owner],resertotp,isverifiedotp,expiretimeofotp
const userSchema=new mongoose.Schema({
  fullName:{
    type:String,
    required:true,
  },
  email:{
    type:String,
    required:true,
    unique:true,
  },
  password:{
    type:String
  },
  mobile:{
    type:String,
    required:true
  },
  role:{
    type:String,
    enum:["user","owner","deliverBoy"],
    required:true
  },
  resetOtp:{
    type:String,
   
  },
  isOtpVerified:{
    type:Boolean,
    default:false
  },
  otpExpires:{
    type:Date,
    default:Date.now
  }
},{timeStamps:true});

const User=mongoose.model("User",userSchema);

export default User;