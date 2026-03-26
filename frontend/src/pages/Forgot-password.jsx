import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { serverUrl } from '../App';
import axios from 'axios';
import{ClipLoader} from 'react-spinners';

const Forgotpassword = () => {
  const Navigate=useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const[err,setErr]=useState(" ");
  const[loading,setLoading]=useState(false);
  //
  //email
  //verify otp
  //change password
  const handleSendOtp=async()=>{
    console.log({email});
try {
  setLoading(true);
  const result=await axios.post(`${serverUrl}/api/auth/send-otp`,{
    email
  },{withCredentials:true});
  console.log(result);
  setStep(2);
  setErr(" ");
  setLoading(false);
} catch (error) {
   console.log(error.response?.data?.message||"An error occurred");
   setErr(error.response.data.message);
   setLoading(false);
   setTimeout(() => {
    setErr(" ");
   }, 5000);
}
  }
    const handleVerifyOtp=async()=>{
try {
  setLoading(true);
  const result=await axios.post(`${serverUrl}/api/auth/verify-otp`,{
    email
    ,otp
  },{withCredentials:true});
  setStep(3);
  setErr(" ");
  setLoading(false);
  console.log(result);
} catch (error) {
   console.log(error.response?.data?.message||"An error occurred");
}
  }
  const handleResetPassword=async()=>{

    if(newPassword!=confirmPassword){
      alert("Passwords do not match!");
      return;
      setErr("Passwords do not match!");
    }
    try {
      const result=await axios.post(`${serverUrl}/api/auth/reset-password`,{
        email,
        newPassword
      }
     
      ,{
        withCredentials:true
      }
        
    )
      console.log(result);
      alert("Password changed successfully!");

      Navigate('/signin');

    } catch (error) {
      console.log(error.response?.data?.message||
        "An error occurred"
      )
    }
  }
  return (
    <div className='flex w-full items-center justify-center min-h-screen p-4 bg-[#fff9f6]'>
      <div className='bg-white rounded-xl shadow-lg w-full max-w-md p-8 flex flex-col gap-4'>
        <div className='flex items-center gap-2'>
          <p className='text-2xl cursor-pointer ' onClick={() => Navigate('/signin')}>⬅️</p>
          <h2 className='text-2xl font-bold text-center text-[#ff4d2d]'>Forgot Password </h2>
        </div>
        <div className='w-full'>
        {step==1&&
        <div>
           <div className='flex flex-col mb-6'>
          <label htmlFor='email' className='block text-gray-700 font-medium mb-2 '>Email</label>
          <input type='email' placeholder='Enter your Email' id='email' className='w-full border rounded-lg px-3 py-2 mb-2 focus:outline-none focus:border-gray-500 border-gray-200' required
          onChange={(e)=>setEmail(e.target.value)}
          /> 
              <button className='w-full mt-4 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 font-semibold hover:scale-95 cursor-pointer bg-[#ff4d2d] text-white hover:bg-[#e64323]' onClick={handleSendOtp} disabled={loading} >{loading?<ClipLoader size={20} color='white'/>:"Send OTP"}</button>
              <p className='text-center text-red-500 my-2.5'>*{err}</p>
         </div>
          </div>
        }
      </div>

        <div className='w-full'>
        {step==2&&
        <div>
           <div className='flex flex-col mb-6'>
          <label htmlFor='otp' className='block text-gray-700 font-medium mb-2 '> OTP</label>
          <input type='text' placeholder='Enter your OTP' id='otp' className='w-full border rounded-lg px-3 py-2 mb-2 focus:outline-none focus:border-gray-500 border-gray-200' required
          value={otp}
          onChange={(e)=>setOtp(e.target.value)}
          /> 
              <button className='w-full mt-4 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 font-semibold hover:scale-95 cursor-pointer bg-[#ff4d2d] text-white hover:bg-[#e64323]' onClick={handleVerifyOtp} disabled={loading} >{loading?<ClipLoader size={20} color='white' />:"Verify OTP"}</button>
              {err&&<p className='text-center text-red-500 my-2.5'>*{err}</p>}
         </div>
          </div>
        }
      </div>
        <div className='w-full'>
        {step==3&&
        <div>
           <div className='flex flex-col mb-6'>
          <label htmlFor='newpassword' className='block text-gray-700 font-medium mb-2 '>Enter Password</label>
          <input type='password' placeholder='Enter your password' id='newpassword' className='w-full border rounded-lg px-3 py-2 mb-2 focus:outline-none focus:border-gray-500 border-gray-200'
          onChange={(e)=>setNewPassword(e.target.value)}
          /> 
          </div>

          <div className='flex flex-col mb-6'>
            <label htmlFor='confirmpassword' className='block text-gray-700 font-medium mb-2 '>Confirm Password</label>
            <input type='password' placeholder='Enter your password' id='confirmpassword' className='w-full border rounded-lg px-3 py-2 mb-2 focus:outline-none focus:border-gray-500 border-gray-200'
            onChange={(e)=>setConfirmPassword(e.target.value)}
            /> 
          </div>
          <button className='w-full mt-4 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 font-semibold hover:scale-95 cursor-pointer bg-[#ff4d2d] text-white hover:bg-[#e64323]' onClick={
            handleResetPassword
          } disabled={loading} >{loading?<ClipLoader size={20} color='white'/>:"Reset Password"}</button>
          {err&&<p className='text-center text-red-500 my-2.5'>*{err}</p>}
         
          </div>
        }
      </div>

      </div>
    
      
    </div>
      
  )
}

export default Forgotpassword