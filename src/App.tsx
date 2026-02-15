import { useState } from "react";
import "./styles.css";
import TicTacToeUI from "./TicTacToe";

export default function App() {
  let initialGameState = new Array(9).fill("");
  const [gameState, setGameState] = useState(initialGameState);
  const [isGameOn, setIsGameOn] = useState(false);
  const handleReset = () => {
    setIsGameOn(false);
    setGameState(initialGameState);
  };

  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <h2>Start editing to see some magic happen!</h2>
      <TicTacToeUI
        stateObj={gameState}
        play={isGameOn}
        setGameState={setGameState}
      />
      <div className="interaction">
        <button disabled={isGameOn} onClick={() => setIsGameOn(true)}>
          {" "}
          Play
        </button>
        <button disabled={!isGameOn} onClick={handleReset}>
          {" "}
          Reset
        </button>
      </div>
    </div>
  );
}
