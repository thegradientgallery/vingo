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





const SignUp = () => {
  const primaryColor="#ff424d";
  const hoverColor="#e64323";
  const bgColor="#fff9f6";
  const borderColor="#ddd";
  const dispatch=useDispatch();
  const[loading,setLoading]=useState(false);
  const[showPassword,setShowPassword]=useState(false);
  const[role,setRole]=useState('user');
  const navigate=useNavigate();
  const[fullName,setFullName]=useState('');
  const[email,setEmail]=useState('');
  const[mobile,setMobile]=useState('');
  const[password,setPassword]=useState('');
    const[err,setErr]=useState(" ");
  //google auth provider(auth,provider),popup
  
  const handleGoogleAuth=async()=>{
     if(!mobile){
        return alert("Mobile number is required");
        setErr("Mobile number is required");
       
     }
     
    try {
     const provider=new GoogleAuthProvider();
    const result=await signInWithPopup(auth,provider);
    const {data}=await axios.post(`${serverUrl}/api/auth/google-auth`,{fullName:result.user.displayName,email:result.user.email,role, mobile},{withCredentials:true});
     dispatch(setUserData(data));
 
    setErr(" ");
   
    } catch (error) {
      console.log(error.response?.data?.message||"An error occurred");
      alert(error.message);
      setLoading(false);
      setErr(error.response.data.message);
    }
  }
const handleSignUp=async()=>{

  try {
    setLoading(true);
      console.log({fullName,email,password,mobile,role});
    const result=await axios.post(`${serverUrl}/api/auth/signup`,{
      fullName,email,password,mobile,role
    },{withCredentials:true})
   dispatch(setUserData(result.data));
    alert("Sign Up Successful!");
    navigate('/signin');
    setErr(" ");
    setLoading(false);
  } catch (error) {
    console.log(error); 
    // Display the exact error message sent from the backend
    setErr(error.response.data.message);
    alert(error.response?.data?.message || "An error occurred during signup.");
    setLoading(false);
    setTimeout(()=>{
      setErr(" ");
    },5000);
  }
}

  return (
    <div className='min-h-screen flex items-center justify-center p-4 w-full ' style={{backgroundColor:bgColor}}>
      <div className={`bg-white rounded-xl shadow-lg w-full max-w-md p-8  border-[${borderColor}] `}>
        <h2 className={`text-3xl font-bold mb-2 `} style={{color:primaryColor}}>Vingo</h2>
        <p className='text-gray-600 mb-4 font-bold'>Create your account ,Enjoy Delicious <span className="bg-linear-to-r from-red-500 to-orange-800 text-transparent bg-clip-text text-[19px] ">Food </span> <span className='text-2xl '> 😋</span></p>
       
         <div>
          <label htmlFor='fullName' className='block text-gray-700 font-medium mb-2'>Full Name</label>
          <input type='text' placeholder='Enter your Full Name' id='fullName' className='w-full border rounded-lg px-3 py-2 mb-2 focus:outline-none focus:border-amber-500 border-amber-200' required onChange={(e)=>{setFullName(e.target.value)}
        } /> 
         </div>

          <div>
          <label htmlFor='email' className='block text-gray-700 font-medium mb-2 '>Email</label>
          <input type='email' placeholder='Enter your Email' id='email' className='w-full border rounded-lg px-3 py-2 mb-2 focus:outline-none focus:border-amber-500 border-amber-200' required
          onChange={(e)=>setEmail(e.target.value)}
          /> 
         </div>
          
           <div>
          <label htmlFor='mobile' className='block text-gray-700 font-medium mb-2 '>Mobile Number</label>
          <input type='number' placeholder='Enter your Mobile Number' id='mobile' className='w-full border rounded-lg px-3 mb-2 py-2 focus:outline-none focus:border-amber-500 border-amber-200' required
          onChange={(e)=>setMobile(e.target.value)}
          /> 
         </div>

          <div>
          <label htmlFor='password' className='block text-gray-700 font-medium mb-2 '>Password</label>
          <div className='relative'>
             <input type={`${showPassword?'text':'password'}`} placeholder='Enter your Password' id='password' className='w-full border rounded-lg px-3 mb-2 py-2 focus:outline-none focus:border-amber-500 border-amber-200' required
             onChange={(e)=>setPassword(e.target.value)}
             /> 
                <button className='absolute right-3 top-3.5  cursor-pointer text-gray-500' onClick={()=>setShowPassword(prev=>!prev)}>{showPassword?<FaRegEyeSlash/>:<FaRegEye/>}</button>
          </div>
        
         </div>

           <div>
          <label htmlFor='role' className='block text-gray-700 font-medium mb-2 '>Role</label>
          <div className='flex gap-2'>
            {["user","owner","deliveryBoy"].map((r,index)=>(
              <button key={index} className=' flex-1 border rounded-lg px-3 py-2 cursor-pointer text-center font-medium transition-colors ' onClick={()=>setRole(r)}
              style={role==r?{backgroundColor:primaryColor,color:"white"}:{border:`1px solid ${primaryColor}`,color:"#333"}}
              >{r}</button>
            ))}
          </div>
        
           <button className='w-full mt-4 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 font-semibold hover:scale-95 cursor-pointer bg-[#ff4d2d] text-white hover:bg-[#e64323]'onClick={handleSignUp} disabled={loading} >{loading?<ClipLoader size={20}color='white' />:"Sign Up"}</button>

{err&&<p className='text-center text-red-500 my=2.5'>*{err}</p>}
{err&&<p className='text-center text-red-500 my-2.5'>{err}</p>}
           <button className='w-full mt-4 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 cursor-pointer border-gray-200 hover:bg-gray-100' onClick={handleGoogleAuth} >
            <FcGoogle size={20} className='block' /><span>SignUp with Google</span>
           </button>
           
           <p className='mt-4 text-center'>Already have an Account ? <span className='underline text-blue-700 hover:text-blue-800 cursor-pointer' onClick={()=>navigate('/signin')}>Sign In </span> </p>
         </div>



      </div>
   
    </div>
  )
}

export default SignUp