import React from 'react'
import {Routes,Route, Navigate } from 'react-router-dom';
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn ';
export const serverUrl="http://localhost:8000"
import Forgotpassword from './pages/Forgot-password';
import Home from './pages/Home';
import useGetCurrentUser from './hooks/useGetCurrentUser';
import { useSelector } from 'react-redux';
import useGetCity from './hooks/useGetCity';
import useGetMyShop from './hooks/userGetMyShop';


const App = () => {
  useGetCity();
  useGetCurrentUser();
  useGetMyShop();
  const{userData}=useSelector(state=>state.user)
  return (
   <Routes>
    <Route path="/signup" element={!userData?<SignUp/>:<Navigate to='/'/>}/>
    <Route path="/signin" element={!userData?<SignIn/>:<Navigate to='/'/>}/>
    <Route path="/forgot-password" element={!userData?<Forgotpassword/>:<Navigate to='/'/>}/>
    <Route path="/" element={userData ? <Home/> : <Navigate to={'/signin'}/>}/>
   </Routes>
  )
}

export default App