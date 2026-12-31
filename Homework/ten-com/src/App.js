import './App.css';
import data from './data/gamelist.json';
import Game from './components/Game.js';
import musicdata from './data/songslist.json';
import ChoseSongs from './components/ChoseSongs.js';

function App() {
  return (
    <div className="App">
      <div>
        <ChoseSongs musicdata={musicdata}/>
      </div>
      <div className='game-list'>
        {
          data.map((item, index) => (
            <Game key={index} gameinfo={item} ></Game>
          ))
        }
      </div>
    </div>
  );
}

export default App;
