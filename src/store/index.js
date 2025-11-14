import {configureStore} from '@reduxjs/toolkit';
import { scoreSlice } from './scoreSlice';
import { todoSlice } from './todoSlice';

export const store = configureStore({
    reducer: {
        score: scoreSlice.reducer,
        todos: todoSlice.reducer
    }
});