import './App.css';
import {useDispatch, useSelector} from 'react-redux';
import { scoreSlice } from './store/scoreSlice';

function App() {

  const home = useSelector(scoreSlice.selectors.getHome);
  const score = useSelector(scoreSlice.selectors.getScore);
  console.log('ciao',  home);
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


  console.log('render');

  return (
    <div className="container">
      <h1 onClick={homeHandler}>{score.home}</h1>
      <h1 onClick={reset}>-</h1>
      <h1 onClick={awayHandler}>{score.away}</h1>
    </div>
  )
}

export default App
