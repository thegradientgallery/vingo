import axios from 'axios'
import React, { useEffect } from 'react'
import { serverUrl } from '../App'
import { useDispatch } from 'react-redux'
import { setMyShopData } from '../redux/ownerSlice'


const useGetMyShop = () => {
  const dispatch=useDispatch();
 useEffect(()=>{

   const fetchShop=async()=>{
    try {
      const result=await axios.get(`${serverUrl}/api/shop/get-my`,{
        withCredentials:true

      });
      dispatch(setMyShopData(result.data ));
    } catch (error) {
      console.log(error);
      dispatch(setMyShopData(null)); // Ensure userData is null if fetching fails
    }
   }
   fetchShop();
 },[])
}

export default useGetMyShop