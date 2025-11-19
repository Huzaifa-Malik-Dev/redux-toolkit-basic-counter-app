import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    countValue: 0
}

export const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        increment: (state) => {
            state.countValue++;
        },
        decrement: (state) => {
            state.countValue--;
        },
        resetCounter: (state) => {
            state.countValue = 0;
        }
    }
})

export const { increment, decrement, resetCounter } = counterSlice.actions;
export default counterSlice.reducer;