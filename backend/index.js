import express from "express"
import dotenv from "dotenv"
 dotenv.config();
import connectDb  from "../backend/config/db.js"
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";
import cors from "cors";


 //if one port is busy then it uses another
 const port=process.env.PORT||5000;


const app=express();

app.use(express.json());
app.use(cookieParser());


app.use(cors({
  origin:"http://localhost:5173",
  credentials:true
}));

app.use("/api/auth",authRouter);
app.use("/api/user",userRouter);




app.listen(port,()=>{
   connectDb();
  console.log(`Server Started at ${port}`);
})

 
