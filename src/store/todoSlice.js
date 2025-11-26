import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { deleteRemoteTodo, editRemoteTodo, getRemoteTodos } from "../todoService";

const INITIAL_STATE = [];

export const todoSlice = createSlice({
    name: 'todos',
    initialState: INITIAL_STATE,
    reducers: {
        loadTodos: (_, {payload}) => payload,
        toggleDone: (s, {payload}) => {
            const index = s.findIndex(x => x.id === payload.todo.id);
            s[index].done = !s[index].done;
        },
        deleteTodo: (s, {payload}) => {
            const index = s.findIndex(x => x.id === payload.todo.id);
            s.splice(index, 1);
        }
    },
    extraReducers: builder => {
        builder
        // .addCase(deleteTodoThunk.fulfilled, (s, todo) => {
        //     const index = s.findIndex(x => x.id === todo.id);
        //     s.splice(index, 1);
        // })
        .addCase(getTodosThunk.fulfilled, (_, {payload}) => payload)
        .addCase(toggleTodosThunk.fulfilled, (s, {payload}) => {
            return s.map(x => x.id === payload.id ? payload : x);
        })
    },
    selectors: {
        getTodos: s => s
    }
});

export const deleteTodoThunk = createAsyncThunk(
    'todos/deleteRemote',
    async (todo) => {
        await deleteRemoteTodo(todo);
        return todo
    }
);

// export const deleteTodoThunk = todo => async (dispach) => {
//     await deleteRemoteTodo(todo);
//     dispach(todoSlice.actions.deleteTodo({todo}));
// }

export const getTodosThunk = createAsyncThunk(
    'todos/getTodosRemote',
    async (todo) => {
        return await getRemoteTodos(todo);
    }
);

export const toggleTodosThunk = createAsyncThunk(
    'todos/toggleTodosRemote',
    async (todo) => {
        return await editRemoteTodo({...todo, done: !todo.done});
    }
);
