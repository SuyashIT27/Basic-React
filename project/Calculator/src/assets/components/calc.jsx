import { useState } from "react";
import Buttons from "./buttons";
import "./calc.css";

function Calc() {
  function fetchingData(btn) {
    if (btn === "=") {
      try {
        // eslint-disable-next-line react-hooks/unsupported-syntax
        const ans = eval(String(getScreen.toString()));
        setScreen(String(ans));
      } catch {
        setScreen("Error");
      }
    } else if (btn === "C") {
      setScreen("");
    } else if (btn == "DELETE") {
      setScreen(getScreen.slice(0, -1));
    } else {
      setScreen(getScreen + btn);
    }
  }
  const [getScreen, setScreen] = useState("");

  return (
    <>
      <div className="calc-wrapper">
        <input className="Screen" placeholder={getScreen}></input>
        <Buttons onBtnClick={fetchingData}></Buttons>
      </div>
    </>
  );
}
export default Calc;
