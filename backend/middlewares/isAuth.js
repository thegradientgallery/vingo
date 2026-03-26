 import jwt from "jsonwebtoken";
//from cookie get  token
//verify it
//req.userId=decodeToken.userId
//next
 const isAuth=async(req,res,next)=>{
  try{  const token=req.cookies.token;

  if(!token){
    return res.status(400).json({message:"no token found"});
  }
  const decodeToken=jwt.verify(token,process.env.JWT_SECRET);
  if(!decodeToken){
    return res.status(400).json({message:"invalid token"});
  }
 
  req.userId=decodeToken.userId;
  next();
}catch(err){
    return res.status(500).json({message:"is Auth Error"});
}

 }
 export default isAuth;