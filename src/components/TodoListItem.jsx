import {useDispatch} from 'react-redux';
import { todoSlice } from '../store/todoSlice';

export const TodoListItem = ({todo}) => {
    const dispatch = useDispatch();

    function clickHandler() {
        dispatch(todoSlice.actions.toggleDone({todo}));
    }

    function deleteTodo() {

    }

    return (
        <li>
            <span className={todo.done ? 'todo done' : 'todo'}>{todo.text}</span>
            <button onClick={clickHandler}>{todo.done ? 'undone' : 'done'}</button>
            <button onClick={deleteTodo}>delete</button>
        </li>
    )
}