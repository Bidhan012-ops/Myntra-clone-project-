import {configureStore} from "@reduxjs/toolkit";
import itemslice from "./itemslice";
import { fatchitemslice } from "./fatchitemslice";
import Bagitemslice from "./Bagitemslice";
import { itemcountslice } from "./Bagitemslice";
const myntrastore=configureStore({
    reducer:{
        items:itemslice.reducer,
        fatchitem:fatchitemslice.reducer,
        Bagitems:Bagitemslice.reducer,
        Bagitemcount:itemcountslice.reducer,
    }
})
export default myntrastore;
