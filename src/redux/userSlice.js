import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "User 1",
  age: 30,
  email: "user1@gmail.com",
};

const userSlice = createSlice({
  name: "user",

  initialState,

  reducers: {
    updateName: (state, action) => {
      state.name = action.payload;
    },
    resetUser: () => {
      return initialState;
    },
  },
});

export const { updateName, resetUser } = userSlice.actions;

export default userSlice.reducer;

// State = Current data
// Action = What you want to do
// Reducer = How to update the data

// reducers is a property of createSlice().
// It contains functions that define how to update the Redux state.
// You can define multiple reducer functions inside it.

// updateName: (state, action) => {
//   state.name = action.payload;
// }
// state - Current Redux state
// action - Information about the dispatched action

// Payload = Data sent with an action
// In Redux Toolkit, action.payload receives that data.
