import { useReducer, useState } from 'react'
import './App.css';
import { produce } from 'immer';


function myReducer(state, action) {
  const res = produce(state, draft => {
    switch(action.type) {
      case 'home':
        draft.home++;
        break;
      case 'away':
        draft.away++;
        break;
      case 'reset':
        draft.home = 0;
        draft.away = 0;
        break;
    }
  });

  return res;

}


function App() {
  const [score, dispach] = useReducer(myReducer ,{home: 12, away: 0, color: 'red', height: 22});
  // const [score, setScore] = useState({home: 0, away: 0});
  // const [home, setHome] = useState(0);
  // const [away, setAway] = useState(0);

  function homeHandler() {
    dispach({type: 'home'});
    // setScore(s => ({home: s.home + 1, away: s.away}));
  }

  function awayHandler() {
    dispach({type: 'away'});
    // setScore(s => ({home: s.home, away: s.away + 1}));
  }

  function reset() {
    dispach({type: 'reset'});
    // setScore({home: 0, away: 0});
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
