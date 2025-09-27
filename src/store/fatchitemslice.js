import { createSlice } from "@reduxjs/toolkit";

 export const fatchitemslice=createSlice({
    name:'fatchitem',
    initialState:{fatchdone:false,currentlyfatching:false} ,
    reducers:{
        fatchitemdone:(state)=>{
             state.fatchdone=true;
        },
        fatchingitemstarted:(state)=>{
             state.currentlyfatching=true;
        },
        fatchingitemended:(state)=>{
             state.currentlyfatching=false;
        }
    }
})
export const fatchitemactions=fatchitemslice.actions;