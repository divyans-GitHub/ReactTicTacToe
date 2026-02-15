import React, { useEffect, useState } from "react";

export interface TicTacToeProps {
  stateObj: Array<string>;
  play: boolean;
  setGameState: Function;
}

const TicTacToe = (props: TicTacToeProps) => {
  const { stateObj, play, setGameState } = props;
  const [lastIn, setLastIn] = useState("");

  useEffect(() => {
    if (!play) return;
    for (let i = 0; i < 3; i++) {
      let curVal;
      let pass = false;
      let breakLoop = false;
      for (let j = 0; j < 3; j++) {
        // checking each rows
        if (curVal === "") break;
        if (curVal && curVal !== "" && curVal !== stateObj[j + 3 * i]) {
          breakLoop = true;
          break;
        } else {
          curVal = stateObj[j + 3 * i];
        }
        console.log("dfds", curVal);
      }
      if (!breakLoop && curVal !== "") {
        pass = true; // no need
        window.alert("The played played last, Has won the Game. Cheers !");
        break;
      }

      curVal = undefined;
      for (let k = 0; k < 25; k += 3) {
        // check for col
        if (curVal === "") break;
        if (curVal && curVal !== "" && curVal !== stateObj[(k + 3 * i) % 10]) {
          breakLoop = true;
          break;
        } else {
          curVal = stateObj[k + 3 * i];
        }
      }
      if (!breakLoop && curVal !== "") {
        pass = true; // no need
        window.alert("The player played last, Has won the Game. Cheers !");

        break;
      }
    }

    // check diag
    // 0, 4,8  | 2, 4, 6
    let curVal = stateObj[0];
    if (curVal != "" && curVal === stateObj[4] && curVal === stateObj[8]) {
      window.alert("The player played last, Has won the Game. Cheers !");
    }

    curVal = stateObj[2];
    if (curVal != "" && curVal === stateObj[4] && curVal === stateObj[6]) {
      window.alert("The player played last, Has won the Game. Cheers !");
    }
  }, [stateObj, play]);

  const handleOnChange = (value: string, index: number) => {
    if (value != "x" && value != "o" && value != "") {
      return;
    }
    if (value === lastIn) return;
    setLastIn(value);
    setGameState((prev: any) => {
      return prev.map((ele: string, ind: number) =>
        index === ind ? value : ele
      );
    });
  };

  const getInputFields = () => {
    let InputFields = [];
    for (let i = 0; i < stateObj.length; i++) {
      InputFields.push(
        <input
          className="inputFont"
          value={stateObj[i]}
          disabled={!play}
          onChange={(e: any) => handleOnChange(e.target.value, i)}
        />
      );
    }
    return InputFields;
  };

  return <div className="ticTacCon">{getInputFields().map((ele) => ele)}</div>;
};

export default TicTacToe;
