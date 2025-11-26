import {useDispatch} from 'react-redux';
import { deleteTodoThunk, todoSlice, toggleTodosThunk } from '../store/todoSlice';
import { deleteRemoteTodo } from '../todoService';

export const TodoListItem = ({todo}) => {
    const dispatch = useDispatch();

    function clickHandler() {
        // dispatch(todoSlice.actions.toggleDone({todo}));
        dispatch(toggleTodosThunk(todo));
    }

    function deleteTodo() {
        dispatch(deleteTodoThunk(todo));
        // await deleteRemoteTodo(todo);
        // dispatch(todoSlice.actions.deleteTodo({todo}));
    }

    return (
        <li>
            <span className={todo.done ? 'todo done' : 'todo'}>{todo.text}</span>
            <button onClick={clickHandler}>{todo.done ? 'undone' : 'done'}</button>
            <button onClick={deleteTodo}>delete</button>
        </li>
    )
}