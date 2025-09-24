import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: true
}

export const toggleTheme = createSlice({
    name: "toggleTheme",
    initialState,
    reducers: {
        toggle(state) {
            state.value = !state.value
        }
    }
})

export default toggleTheme.reducer
export const {toggle} = toggleTheme.actions