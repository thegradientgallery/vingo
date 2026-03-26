//token Generation Takes place Here
import jwt from "jsonwebtoken";


const genToken=async (userId)=>{
try {
    const token=await jwt.sign({userId},process.env.JWT_SECRET,{expiresIn:"7d"});
    return token;
} catch (error) {
  console.log(error,"unable to generate token");
}
}

export default genToken;