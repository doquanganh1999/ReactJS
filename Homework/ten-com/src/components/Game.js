import './Game.css';
import { useEffect, useRef, useState } from 'react';

async function Run(name) {
    return import(`./${name}.js`);
}

async function MakeEmptyScreen() {
    document.querySelectorAll('.game').forEach((element) => {
        element.style.display = 'none';
    });
}

function Game({ gameinfo }) {
    const [ActiveGame, setActiveGame] = useState(null);
    const [error, setError] = useState('');
    const gameRef = useRef(null);

    useEffect(() => {
        if (ActiveGame) {
            gameRef.current?.focus();
        }
    }, [ActiveGame]);

    async function handlePlay() {
        setError('');

        try {
            const module = await Run(gameinfo.play);
            if (typeof module.default !== 'function') {
                throw new Error(`${gameinfo.play}.js does not export a React component.`);
            }

            setActiveGame(() => module.default);
            MakeEmptyScreen();
        } catch (loadError) {
            setActiveGame(null);
            setError(`Could not load ${gameinfo.name}: ${loadError.message}`);
        }
    }

    return (
        <>
            <div className='game'>
                <div className='game-info'>
                    <img className='game-img' src={gameinfo.img} alt={gameinfo.name} />
                    <div className='game-name'>
                        <b >{gameinfo.name}</b>
                    </div>
                </div>
                <button className='game-play' onClick={handlePlay} type='button'>Play</button>
            </div>
            {error && <p className='alert'>{error}</p>}
            {ActiveGame &&
                <div className='game-mini-game'>
                    <div>
                        <h2>{gameinfo.name}</h2>
                        <p>{gameinfo.description}</p>
                    </div>
                    <ActiveGame />
                    <button onClick={()=>{
                        setActiveGame(null);
                        window.location.reload();
                    }}>Close</button>
                </div>}
        </>
    )
}
export default Game;