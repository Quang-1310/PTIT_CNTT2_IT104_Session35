import { createSlice } from "@reduxjs/toolkit";

const initialState: number[] = [];

export const randomSlice = createSlice({
    name: "randomNumber",
    initialState,
    reducers: {
        random(state){
            const value = Math.ceil(Math.random() * 1000);
            state.push(value);
        }
    }
})

export default randomSlice.reducer
export const { random } = randomSlice.actions 