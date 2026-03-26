import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();


// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  host:"smtp.gmail.com",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS,
  },
});

export const sendOtpMail=async(to,otp)=>{
  await transporter.sendMail({
    from:process.env.EMAIL,
    to,
    subject:"Reset Your Password",
    html:`<p>Your Otp is ${otp}.It will Expire in Five minutes</p>`   

  })
}