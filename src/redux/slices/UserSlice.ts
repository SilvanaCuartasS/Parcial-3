import { createSlice, type PayloadAction } from "@reduxjs/toolkit";


type InitialState = {
  name: string;
  email: string;
};

//Estado inicial
const initialState: InitialState = {
  name: "",
  email: "",
};

export const AuthSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {

    setNameState: (state, action: PayloadAction<string>) => {
      state.name = action.payload;
    },
  },
});

export const { setNameState } = AuthSlice.actions;
export default AuthSlice.reducer;