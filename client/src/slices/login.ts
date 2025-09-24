import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Account {
  id: string;
  userName: string;
  email: string;
  password: string;
}

const initialState: Account = {
  id: "",
  userName: "",
  email: "",
  password: "",
};

export const account = createSlice({
  name: "account",
  initialState,
  reducers: {
    loginAccount(state, action: PayloadAction<Account>) {
      return action.payload;
    },
    logout() {
      return initialState; 
    },
  },
});

export default account.reducer;
export const { loginAccount, logout } = account.actions;
