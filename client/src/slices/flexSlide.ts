import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: true
}

export const flexSlice = createSlice({
    name: "flexSlice",
    initialState,
    reducers:{
        flex(state){
            state.value = !state.value
        }
    }
})

export default flexSlice.reducer

export const {flex} = flexSlice.actions