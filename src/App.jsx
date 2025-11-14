import './App.css';
import {useDispatch, useSelector} from 'react-redux';
import { scoreSlice } from './store/scoreSlice';
import { TodoList } from './components/TodoList';
import { todoSlice } from './store/todoSlice';

function App() {
  const dispach = useDispatch();

  function homeHandler() {
    dispach(scoreSlice.actions.home());
  }

  function awayHandler() {
    dispach(scoreSlice.actions.away());
  }

  function reset() {
    dispach(scoreSlice.actions.reset());
  }

  function tmp() {
    dispach(todoSlice.actions.toggleDone({todo: {id: '2'}}));
  }


  console.log('render');

  return (
    <>
        <TodoList />
        <button onClick={tmp}>aaaa</button>
    </>

    // <div className="container">
    //   <h1 onClick={homeHandler}>{home}</h1>
    //   <h1 onClick={reset}>-</h1>
    //   <h1 onClick={awayHandler}>{away}</h1>
    // </div>
  )
}

export default App
