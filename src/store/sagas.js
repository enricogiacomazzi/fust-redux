import { call, put, takeEvery, takeLatest } from 'redux-saga/effects'
import { getRemoteTodos } from '../todoService';
import { todoSlice } from './todoSlice';


function * getTodos() {
    const todos = yield call(getRemoteTodos);
    yield put(todoSlice.actions.loadTodos(todos));
}


export function * rootSaga() {
    yield takeEvery('todos/getTodosSaga', getTodos);
}