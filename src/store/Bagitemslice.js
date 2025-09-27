import { createSlice } from "@reduxjs/toolkit";
const Bagitemslice=createSlice({
    name:'Bagitem',
    initialState:[],
    reducers:{
        ADD_ITEM:(state,action)=>{
        state.push(action.payload);
        },
        DELETE_ITEM:(state,action)=>{
       return state.filter(item=>item.id!=action.payload);
        }
    }
})
 export const itemcountslice=createSlice({
    name:'counter',
    initialState:0,
    reducers:{
        Add_count:(state)=>{
        return state+1;
        },
        Delete_count:(state)=>{
        return state-1;
        }
    }
})
export const itemcountaction=itemcountslice.actions;
export const Bagitemacton=Bagitemslice.actions;
export default Bagitemslice;

