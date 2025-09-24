import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
interface User {
    id: number;
    name: string;
    isFavorite: boolean;
}

const initialState: User[] = [
    { id: 1, name: "Nguyễn Văn A", isFavorite: true },
    { id: 2, name: "Nguyễn Văn B", isFavorite: false },
    { id: 3, name: "Nguyễn Văn C", isFavorite: true },
    { id: 4, name: "Nguyễn Văn D", isFavorite: true },
]

export const listFavoriteUserSlice = createSlice({
    name: "listFavoriteUser",
    initialState,
    reducers: {
        toggleFavorite(state, actions: PayloadAction<number>){
            const user = state.find((user) => user.id === actions.payload);
            if(user){
                user.isFavorite = !user.isFavorite
            }
        }
    }
})

export default listFavoriteUserSlice.reducer
export const {toggleFavorite} = listFavoriteUserSlice.actions