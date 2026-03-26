import axios from 'axios'
import React, { useEffect } from 'react'

import { useDispatch, useSelector } from 'react-redux'
import { setCity, } from '../redux/user.Slice '


const useGetCity = () => {
  const dispatch=useDispatch();
  const {userData}=useSelector(state=>state.user);
const apikey=import.meta.env.VITE_GEOAPIKEY
  useEffect(()=>{
    if (userData) {
      navigator.geolocation.getCurrentPosition(async(position)=>{
        console.log(position);
        const latitude=position.coords.latitude;
        const longitude=position.coords.longitude;
        const result=await axios.get(`https://api.geoapify.com/v1/geocode/reverse?lat=${latitude}&lon=${longitude}&lang=en&type=city&format=json&apiKey=${apikey}`);
        console.log(result);
        if (result.data && result.data.results && result.data.results.length > 0) {
          const district = result.data.results[0].state_district;
          console.log("Detected district:", district);
          dispatch(setCity(district));
        }
      })
    }
  },[userData])
}

export default useGetCity