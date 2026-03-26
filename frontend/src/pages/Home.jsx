import React from 'react'
import { useSelector } from 'react-redux'
 import UserDashboard from '../components/userDashboard';
 import OwnerDashboard from '../components/OwnerDashboard';
 import DeliveryBoyDashboard from '../components/DeliveryBoyDashboard';
 import Nav from '../components/Nav';



const Home = () => {
  const {userData}=useSelector(state=>state.user);
 
 
  return (
   <>
     
      {(() => {
        if (!userData) return null;
        switch (userData?.user?.role) {
          case "user":
            return <UserDashboard />;
          case "owner":
            return <OwnerDashboard />;
          case "deliveryBoy":
            return <DeliveryBoyDashboard />;
          default:
            return <div>Unknown user role. Dashboard not available.</div>;
        }
      })()}
      </>
   
  )
}

export default Home