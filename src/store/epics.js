import { combineEpics } from 'redux-observable';
import { tap, map, filter, mergeAll, mergeMap, concatMap, switchMap, exhaustMap } from 'rxjs';
import { getRemoteTodos } from '../todoService';
import { todoSlice } from './todoSlice';

const todoEpic = action$ => action$.pipe(
    filter(a => a.type === 'todos/getTodosSaga'),
    exhaustMap(() => getRemoteTodos()),
    map(data => todoSlice.actions.loadTodos(data))
);


export const rootEpic = combineEpics(
    todoEpic
);