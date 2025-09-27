import { createSlice } from "@reduxjs/toolkit";
const itemslice=createSlice({
    name: 'item'  ,
    initialState:[],
    reducers:{
    addinitialitem:(state,action)=>{
        return action.payload;
    },
    }
})
export default itemslice;
export  const itemaction=itemslice.actions;