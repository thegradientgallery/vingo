import { createSlice } from "@reduxjs/toolkit";

const ownerSlice=createSlice({

  name:"owner",
   initialState:{//initial state
    myShopData:null,

   },
   reducers:{ // to change to perform action
    setMyShopData:(state,action)=>{
      state.myShopData=action.payload;
    }

    }
  
 });
 
 export const {setMyShopData}=ownerSlice.actions;
 export default ownerSlice.reducer;