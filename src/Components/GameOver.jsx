import React from "react";

function GameOver({ winner , onReStart}) {
  return (
    <>
      <div id="game-over">
        <h2>The Game Is Over!</h2>
        {winner && <p>{winner} Won The Match</p>}
        {!winner && <p> The Game Was Tied :( </p>}
        <p>
          <button onClick={onReStart}>rematch</button>
        </p>
      </div>
    </>
  );
}

export default GameOver;
