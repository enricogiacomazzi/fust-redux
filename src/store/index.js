import {configureStore} from '@reduxjs/toolkit';
import { scoreSlice } from './scoreSlice';
import { todoSlice } from './todoSlice';
import createSagaMiddleware from 'redux-saga'
import { rootSaga } from './sagas';

const sagas = createSagaMiddleware();

export const store = configureStore({
    reducer: {
        score: scoreSlice.reducer,
        todos: todoSlice.reducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(sagas)
});


sagas.run(rootSaga);