import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UserState {
    username: string | null;
}
const savedUsername = localStorage.getItem('codeleap_user');

const initialState: UserState = {
    username: savedUsername || null,
};

export const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        signup: (state, action: PayloadAction<string>) => {
            state.username = action.payload;
            localStorage.setItem('codeleap_user', action.payload);
        },
        logout: (state) => {
            state.username = null;
            localStorage.removeItem('codeleap_user');
        },
    },
});

export const { signup, logout } = userSlice.actions;
export default userSlice.reducer;
