import React, { useState } from 'react'
 import {FaLocationDot} from "react-icons/fa6";
 import {IoIosSearch} from "react-icons/io";
 import {FiShoppingCart} from "react-icons/fi";
import { useDispatch, useSelector } from 'react-redux';
import {RxCross2} from "react-icons/rx";
import { setUserData } from '../redux/user.Slice ';

import { serverUrl } from '../App';
import {FaPlus} from "react-icons/fa";
import {TbReceipt2} from "react-icons/tb";

import axios from 'axios';

 
 
const Nav = () => {
  const dispatch=useDispatch();
   
  const handleLogout=async()=>{
 try {
  const result=await axios.get(`${serverUrl}/api/user/signout`,{
    withCredentials:true
  });
 } catch (error) {
  console.log("Error during logout:", error);
  // Optionally, you could display a user-friendly message here, e.g., "Logout failed, but your local session has been cleared."
 } finally {
   // Always clear the user data in the frontend, regardless of backend success or failure
   dispatch(setUserData(null));
    console.log({userData})
 }
  };

  const { myShopData, userData, city } = useSelector(state => state.user);
 const[showinfo,setShowInfo]=useState(false);
 const[showsearch,setShowSearch]=useState(false);
 
  return (
    <div className='w-full h-20 flex items-center justify-between md:justify-center gap-7 px-5 fixed top-0 z-9999 bg-[#fff9f6] overflow-visible'>
      
      {showsearch && userData?.user?.role === "user" && (
        <div className='w-[90%] md:hidden fixed h-17.5 top-20 left-[5%]
        bg-white shadow-xl rounded-lg items-center gap-7 flex focus-within:ring-2 focus-within:ring-amber-400
      '>
        <div className='flex items-center w-[30%] overflow-hidden gap-2.5 px-2.5 border-r-2 border-gray-400'>
           <FaLocationDot size={25} className='text-[#ff4d2d] '/>
           <div className='w-20 truncate text-gray-600' >{city}</div>
        </div>
        <div className='w-[80%] flex items-center gap-2.5'>
       <IoIosSearch size={25} className='text-[#ff4d2d] '/>
          <input type='text' placeholder='Search delicious Food...' className='px-2.5 text-gray-700 outline-0 w-full '/>
        </div>
      </div>)}


      <h2 className='text-3xl font-bold mb-2 text-[#ff4d2d]'>Vingo</h2>
      {userData?.user?.role === "user" &&<div className='md:w-[60%] lg:w-[40%] h-17.5
        bg-white shadow-xl rounded-lg items-center gap-7 hidden focus-within:ring-2 focus-within:ring-amber-400 md:flex
      '>
        <div className='flex items-center w-[30%] overflow-hidden gap-2.5 px-2.5 border-r-2 border-gray-400'>
           <FaLocationDot size={25} className='text-[#ff4d2d] '/>
           <div className='w-20 truncate text-gray-600' >{city || '...'}</div>
        </div>
        <div className='w-[80%] flex items-center gap-2.5'>
<IoIosSearch size={25} className='text-[#ff4d2d] '/>
<input type='text' placeholder='Search delicious Food...' className='px-2.5 text-gray-700 outline-0 w-full '/>
        </div>
      </div>}
      <div className='flex items-center gap-4 '>
        {userData?.user?.role === "user" &&  (showsearch ?<RxCross2 size={25}  className='text-[#ff4d2d] md:hidden ' onClick={()=>setShowSearch(false)}/>: <IoIosSearch size={25} className='text-[#ff4d2d] md:hidden 'onClick={()=>setShowSearch(true)}/>)}
      
    {userData?.user?.role === "owner" ?<>
    {myShopData&&<>   <button className='hidden sm:flex items-center gap-1 p-2 cursor-pointer rounded-full bg-[#ff4d2d]/10 text-[#ff4d2d]'>
        <FaPlus size={20}/>
        <span>Add Food Items</span>
       </button>
        <button className='flex sm:hidden items-center  p-2 cursor-pointer rounded-full bg-[#ff4d2d]/10 text-[#ff4d2d]'>
        <FaPlus size={20}/>
       
       </button></>}
       <div className='hidden md:flex items-center gap-2 cursor-pointer relative px-3 py-1 rounded-lg bg-[#ff4d2d]/10 text-[#ff4d2d] font-medium'>
<TbReceipt2 size={20}/>
<span>My Orders</span>
<span className='absolute -top-2 -right-2 text-white font-bold rounded-full bg-[#ff4d2d] px-1 py '>0</span>
       </div>
       <div className='md:hidden items-center gap-2 cursor-pointer relative px-3 py-1 rounded-lg bg-[#ff4d2d]/10 text-[#ff4d2d] font-medium'>
<TbReceipt2 size={20}/>

<span className='absolute -top-2 -right-2 text-white font-bold rounded-full bg-[#ff4d2d] px-1 py '>0</span>
       </div>
    </>:(<><div className='relative cursor-pointer'>
        <FiShoppingCart size={25} className='text-[#ff4d2d] '/>
        <span className='absolute -right-3 -top-3 text-[#ff4d2d]'>0</span>
      </div>
      <button className='hidden sm:block px-3 py-1 rounded-lg bg-[#ff4d2d]/10 text-sm  text-[#ff4d2d] font-medium cursor-pointer'>My Orders</button>
    </>)
      }


      
      <div className='w-10 h-10 rounded-full flex items-center justify-center bg-[#ff4d2d] text-white text-[18px] shadow-xl cursor-pointer' onClick={()=>setShowInfo(prev=>!prev)}>
  {userData?.user?.fullName?.slice(0,1)?.toUpperCase()}
      </div>
      {showinfo&&
      <div className='fixed top-20 right-2.5 md:right-[25%] lg:right-[25%] w-44 bg-white shadow-2xl rounded-xl p-5 flex flex-col gap-0.5 z-9999'>
        <div className='text-[17px] font-semibold'>{userData?.user?.fullName}</div>
        <div className='text-[#ff4d2d] font-semibold cursor-pointer md:hidden'>My Order</div>
        <div className='text-[#ff4d2d] font-semibold cursor-pointer' onClick={handleLogout}>Logout</div>
        
      </div>}
      </div>
    </div>
  )
}

export default Nav