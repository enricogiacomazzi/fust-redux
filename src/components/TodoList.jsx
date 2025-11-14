import { TodoListItem } from "./TodoListItem"
import {useSelector} from 'react-redux';
import { todoSlice } from '../store/todoSlice';


export const TodoList = () => {
    const todos = useSelector(todoSlice.selectors.getTodos);
    return (
        <ul>
            {todos.map(t => <TodoListItem todo={t} key={t.id} />)}
        </ul>
    )
}