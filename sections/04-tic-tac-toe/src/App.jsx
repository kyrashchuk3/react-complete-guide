import { useState } from 'react';
import Player from './components/Player.jsx';
import GameBoard from './components/GameBoard.jsx';
import Log from './components/Log.jsx';
import GameOver from './components/GameOver.jsx';
import { WINNING_COMBINATIONS } from './winning-combinations.js';

const PLAYERS = { X: 'Гравець 1', O: 'Гравець 2' };
const INITIAL_GAME_BOARD = [[null, null, null], [null, null, null], [null, null, null]];

// Похідний стан: усе обчислюємо з історії ходів, а не зберігаємо окремо
function deriveActivePlayer(gameTurns) {
  return gameTurns.length > 0 && gameTurns[0].player === 'X' ? 'O' : 'X';
}

function deriveGameBoard(gameTurns) {
  const board = INITIAL_GAME_BOARD.map((row) => [...row]);
  for (const { square, player } of gameTurns) board[square.row][square.col] = player;
  return board;
}

function deriveWinner(board, players) {
  for (const [a, b, c] of WINNING_COMBINATIONS) {
    const first = board[a[0]][a[1]];
    if (first && first === board[b[0]][b[1]] && first === board[c[0]][c[1]]) return players[first];
  }
  return null;
}

export default function App() {
  const [players, setPlayers] = useState(PLAYERS);
  const [gameTurns, setGameTurns] = useState([]);

  const activePlayer = deriveActivePlayer(gameTurns);
  const board = deriveGameBoard(gameTurns);
  const winner = deriveWinner(board, players);
  const hasDraw = gameTurns.length === 9 && !winner;

  function handleSelectSquare(row, col) {
    setGameTurns((prevTurns) => [{ square: { row, col }, player: deriveActivePlayer(prevTurns) }, ...prevTurns]);
  }

  function handlePlayerNameChange(symbol, newName) {
    setPlayers((prev) => ({ ...prev, [symbol]: newName }));
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player initialName={PLAYERS.X} symbol="X" isActive={activePlayer === 'X'} onChangeName={handlePlayerNameChange} />
          <Player initialName={PLAYERS.O} symbol="O" isActive={activePlayer === 'O'} onChangeName={handlePlayerNameChange} />
        </ol>
        {(winner || hasDraw) && <GameOver winner={winner} onRestart={() => setGameTurns([])} />}
        <GameBoard onSelectSquare={handleSelectSquare} board={board} />
      </div>
      <Log turns={gameTurns} />
    </main>
  );
}
