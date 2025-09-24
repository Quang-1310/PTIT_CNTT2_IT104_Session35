import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState = "vietnam"

export const languageSlice = createSlice({
    name: "changeLanguage",
    initialState,
    reducers: {
        changeLanguage(state, actions: PayloadAction<string>){
            return actions.payload
        }
    }
})

export default languageSlice.reducer
export const {changeLanguage} = languageSlice.actions