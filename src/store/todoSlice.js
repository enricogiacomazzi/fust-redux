import { createSlice } from "@reduxjs/toolkit";

const INITIAL_STATE = [
    {id: '1', text: 'fare la spesa', done: false},
    {id: '2', text: 'comprare il latte', done: true},
    {id: '3', text: 'fare la grigliata', done: false},
];

export const todoSlice = createSlice({
    name: 'todos',
    initialState: INITIAL_STATE,
    reducers: {
        toggleDone: (s, {payload}) => {
            const index = s.findIndex(x => x.id === payload.todo.id);
            s[index].done = !s[index].done;
        }
    },
    selectors: {
        getTodos: s => s
    }
});
