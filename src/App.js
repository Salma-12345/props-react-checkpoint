import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import PlayerList from './PlayerList';

import players from './players';
function App() {
  return (
    <div className="App">
      <PlayerList players={players}/>
    </div>
  );
}

export default App;
