import { createSlice } from "@reduxjs/toolkit";

//step 1 : make the interface for the state
interface User {
  userName: string;
}

// step 2 : make the initial state
const initialState: User = {
  userName: "",
};

// step 3 : make the slice
const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserName: (state, action) => {
      state.userName = action.payload;
    },
  },
});

// step 4 : export the actions and reducer
export const { setUserName } = userSlice.actions;
export const userReducer = userSlice.reducer;
