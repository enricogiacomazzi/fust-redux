import {configureStore} from '@reduxjs/toolkit';
import { scoreSlice } from './scoreSlice';
import { todoSlice } from './todoSlice';
import { createEpicMiddleware } from 'redux-observable';
import { rootEpic } from './epics';

const epicMiddleware = createEpicMiddleware();

export const store = configureStore({
    reducer: {
        score: scoreSlice.reducer,
        todos: todoSlice.reducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(epicMiddleware)
});


epicMiddleware.run(rootEpic);