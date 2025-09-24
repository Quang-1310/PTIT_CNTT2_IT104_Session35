import { createSlice } from "@reduxjs/toolkit";

const initialState = true
export const statusMenuSlice = createSlice({
    name: "statusMenuSlice",
    initialState,
    reducers: {
        toggleStatusMenu(state){
           return  state = !state
        }
    }
})

export default statusMenuSlice.reducer
export const {toggleStatusMenu} = statusMenuSlice.actions