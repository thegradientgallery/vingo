import User from "../models/user.model.js";

//get user id from re.userId
//find by userid
//return user
 export const getCurrentUser=async(req,res)=>{
  try {
    const userid=req.userId;
    if(!userid){
      return res.status(400).json({message:"user not found"});

    }
    const user=await User.findById(userid);
    if(!user){
      return res.status(400).json({message:"user not found"});

    }
    return res.status(200).json({user});

  } catch (error) {
    return res.status(500).json({message:"get current user error"});
  
  }
 }