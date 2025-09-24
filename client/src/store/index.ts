import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "../slices/counterSlide"
import  randomSlice  from "../slices/randomNumber";
import  toggleTheme  from "../slices/toggleTheme";
import  flexSlice  from "../slices/flexSlide";
import  statusMenuSlice from "../slices/statusMenuSlice";
import languageSlice from "../slices/languageSlice";
import listFavoriteUserSlice  from "../slices/listFavoriteUserSlice";
import  account  from "../slices/login";
export const store = configureStore({
    reducer:{
        counter: counterSlice,
        random: randomSlice,
        toggle: toggleTheme,
        flex: flexSlice,
        statusMenu: statusMenuSlice,
        language: languageSlice,
        listFavoriteUser: listFavoriteUserSlice,
        account: account
    },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;