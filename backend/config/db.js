import mongoose from "mongoose";


const connectDb=async()=>{
  try {
    await  mongoose.connect(process.env.MONGO_URL);
    console.log("Connected To The Database");
  } catch (error) {
    
    console.log("Failed to connect To The Database");
  }
};
export default connectDb;