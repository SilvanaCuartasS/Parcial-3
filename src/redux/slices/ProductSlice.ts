import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Inventary = {

  title: string;
  price: number;
  category: string;
  description: string;
  image: string;
  id: number;
  
};

type InitialState = {
  inventary: Inventary[];
};


const initialState: InitialState = {
  inventary: [],
};


export const ProductSlice = createSlice({
  name: "inventary",
  initialState,
  reducers: {

    setInventary: (state, action: PayloadAction<Inventary[]>) => {
      state.inventary = action.payload;
    },

  },
});

export const { setInventary } = ProductSlice.actions;
export default ProductSlice.reducer;