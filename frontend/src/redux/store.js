import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./user.Slice ";
import ownerSlice from "./ownerSlice";

export const store=configureStore({
  reducer:{
    user:userSlice,
    owner:ownerSlice
  }
});