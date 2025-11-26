import { useEffect } from 'react';
import './App.css';
import { TodoList } from './components/TodoList';
import { useDispatch } from 'react-redux';
import { getTodosThunk, todoSlice } from './store/todoSlice';
import { getRemoteTodos } from './todoService';





function App() {
  const dispach = useDispatch();

  // useEffect(() => {
  //   // dispach(getTodosThunk());
  //   dispach({type: 'todos/getTodosSaga'});
  // }, []);


  const tmp = async () => {
    // console.log(await getRemoteTodos());
    dispach({type: 'todos/getTodosSaga'});
  }

  return (
    <>
      <button onClick={tmp}>tmp</button>
        <TodoList />
    </>
  )
}

export default App
