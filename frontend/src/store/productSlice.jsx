import { createSlice } from "@reduxjs/toolkit";
import { loaduser } from "./UserSlice";


const initialState = {
    products : []
}
 
const productSlice = createSlice({
    name : "product",
    initialState,
    reducers:{
        loaduser: (state , action)=>{
            state.products = action.payload
        }
    }

})

export default productSlice.reducer;
export const {loaduser} = productSlice.actions;