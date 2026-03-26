import React, { useState } from 'react';
import {FaRegEye} from 'react-icons/fa';
import {FaRegEyeSlash} from 'react-icons/fa';
import {FcGoogle} from 'react-icons/fc';
import {useNavigate} from 'react-router-dom';
import axios from 'axios';
import  {serverUrl} from '../App';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../../firebase';
import {ClipLoader} from 'react-spinners';
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/user.Slice ';
import { useSelector } from 'react-redux';



const SignIn = () => {
  const primaryColor="#ff424d";
  const hoverColor="#e64323";
  const bgColor="#fff9f6";
  const borderColor="#ddd";
  const dispatch=useDispatch();
  const[showPassword,setShowPassword]=useState(false);
  const[err,setErr]=useState(" ");
 
  const navigate=useNavigate();
  
  const[email,setEmail]=useState('');
const[loading,setLoading]=useState(false);

  //google auth provider(auth,provider),popup
  const[password,setPassword]=useState('');
  const handleGoogleAuth=async()=>{
    try {
      const provider=new GoogleAuthProvider();
      const result=await signInWithPopup(auth,provider);
       const {data}=await axios.post(`${serverUrl}/api/auth/google-auth`,{fullName:result.user.displayName,email:result.user.email},{withCredentials:true});
      
  dispatch(setUserData(data));
    alert("Sign In Successful!");
    setErr(" ");
    navigate('/');
    } catch (error) {
    setErr(error.response.data.message);
      setLoading(false);
    }
  }
const handleSignIn=async()=>{
  
  try {
    setLoading(true);
      console.log({email,password});
    const result=await axios.post(`${serverUrl}/api/auth/signin`,{
     email,password
    },{withCredentials:true})
    dispatch(setUserData(result.data));
    alert("Sign In Successful!");
    setErr(" ");
    setLoading(false);
    navigate('/');
    
  } catch (error) {
    console.log(error.response?.data?.message || "An error occurred during signup."); 
     setErr(error.response.data.message);
    
  
  }
}

  return (
    <div className='min-h-screen flex items-center justify-center p-4 w-full ' style={{backgroundColor:bgColor}}>
      <div className={`bg-white rounded-xl shadow-lg w-full max-w-md p-8  border-[${borderColor}] `}>
        <h2 className={`text-3xl font-bold mb-2 `} style={{color:primaryColor}}>Vingo</h2>
        <p className='text-gray-600 mb-4 font-bold'> Sign In to Enjoy Delicious <span className="bg-linear-to-r from-red-500 to-orange-800 text-transparent bg-clip-text text-[19px] ">Food </span> <span className='text-2xl '> 😋</span></p>
     

          <div>
          <label htmlFor='email' className='block text-gray-700 font-medium mb-2 '>Email</label>
          <input type='email' placeholder='Enter your Email' id='email' className='w-full border rounded-lg px-3 py-2 mb-2 focus:outline-none focus:border-amber-500 border-amber-200' required
          onChange={(e)=>setEmail(e.target.value)}
          /> 
         </div>
          
       

          <div>
          <label htmlFor='password' className='block text-gray-700 font-medium mb-2 '>Password</label>
          <div className='relative'>
             <input type={`${showPassword?'text':'password'}`} placeholder='Enter your Password' id='password' className='w-full border rounded-lg px-3 mb-2 py-2 focus:outline-none focus:border-amber-500 border-amber-200'  required
             onChange={(e)=>setPassword(e.target.value)}
             /> 
                <button className='absolute right-3 top-3.5  cursor-pointer text-gray-500' onClick={()=>setShowPassword(prev=>!prev)}>{showPassword?<FaRegEyeSlash/>:<FaRegEye/>}</button>
          </div>
          
         </div>

<div className='text-right mb-4 text-[#ff4d2d] font-medium cursor-pointer' onClick={()=>navigate("/forgot-password")}>Forgot Password</div>           
        
           <button className='w-full mt-4 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 font-semibold hover:scale-95 cursor-pointer bg-[#ff4d2d] text-white hover:bg-[#e64323]' required  onClick={handleSignIn} disabled={loading} >{loading?<ClipLoader size={20} color='white'/>:"Sign In"}</button>
        {err&&<p className='text-center text-red-500 my-2.5'>*{err}</p>}

           <button className='w-full mt-4 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 cursor-pointer border-gray-200 hover:bg-gray-100' onClick={handleGoogleAuth}>
            <FcGoogle size={20} className='block'/><span>SignIn with Google</span>
           </button>
           <p className='mt-4 text-center'>Want to  create new Account ? <span className='underline text-blue-700 hover:text-blue-800 cursor-pointer'onClick={()=>navigate('/signup')}>Sign Up </span> </p>
         </div>



      </div>
   
    
  )
}

export default SignIn