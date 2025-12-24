import React, { useState } from "react";
import Player from "./Components/Player";
import GameBoard from "./Components/GameBoard";
import Log from "./Components/Log";
import { WINNING_COMBINATIONS } from "./WiningCombinations";
import GameOver from "./Components/GameOver";
const INITIAL_GAME_BOARD = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""],
];
const PLAYERS = {
  X: "player 1",
  O: "player 2",
};
function deriveActivePlayers(gameTurns) {
  let curentPlayer = "X";
  if (gameTurns.length > 0 && gameTurns[0].player === "X") {
    curentPlayer = "O";
  }
  return curentPlayer;
}

function deriveGameBoard(gameTurns) {
  let gameBoard = [...INITIAL_GAME_BOARD.map((array) => [...array])];
  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;
    gameBoard[row][col] = player;
  }
  return gameBoard;
}

function deriveWinner(gameBoard, players) {
  let winner;
  for (const combination of WINNING_COMBINATIONS) {
    const firstSquareSymbol =
      gameBoard[combination[0].row][combination[0].column];
    const secondSquareSymbol =
      gameBoard[combination[1].row][combination[1].column];
    const thirdSquareSymbol =
      gameBoard[combination[2].row][combination[2].column];
    if (
      firstSquareSymbol &&
      firstSquareSymbol === secondSquareSymbol &&
      firstSquareSymbol === thirdSquareSymbol
    ) {
      winner = players[firstSquareSymbol];
    }
  }
  return winner;
}

function App() {
  const [gameTurns, setGameTurns] = useState([]);
  const [players, setPlayers] = useState(PLAYERS);
  const activePalyer = deriveActivePlayers(gameTurns);
  const gameBoard = deriveGameBoard(gameTurns);
  const winner = deriveWinner(gameBoard, players);
  const hasDraw = gameTurns.length === 9 && !winner;
  function handleSelectSquare(rowIndex, colIndex) {
    setGameTurns((preveTurns) => {
      const curentPlayer = deriveActivePlayers(preveTurns);
      const updatedTurns = [
        { square: { row: rowIndex, col: colIndex }, player: curentPlayer },
        ...preveTurns,
      ];
      return updatedTurns;
    });
  }
  function handleReStart() {
    setGameTurns([]);
  }
  function handlePlayersNameChange(symbol, newName) {
    setPlayers((prevePlayers) => {
      return {
        ...prevePlayers,
        [symbol]: newName,
      };
    });
  }
  return (
    <>
      <main>
        <div id="game-container">
          <ol id="players" className="highlight-player">
            <Player
              InitialName={PLAYERS.X}
              Symbol="X"
              isActive={activePalyer === "X"}
              onChangeName={handlePlayersNameChange}
            />
            <Player
              InitialName={PLAYERS.O}
              Symbol="O"
              isActive={activePalyer === "O"}
              onChangeName={handlePlayersNameChange}
            />
          </ol>
          {(winner || hasDraw) && (
            <GameOver winner={winner} onReStart={handleReStart} />
          )}

          <GameBoard onSelectSquare={handleSelectSquare} board={gameBoard} />
        </div>
        <Log turns={gameTurns} />
      </main>
    </>
  );
}

export default App;
