import { useRef } from "react";

function App() {
  const geetingData = useRef(null);
  const testing = () => {
    geetingData.current.focus();
    geetingData.current.style.color = "red";
    geetingData.current.placeholder="hello";
    console.log(geetingData);
  };
  const toggle = () => {
    if (geetingData.current.style.display == "none") {
      geetingData.current.style.display = "inline";
    } else {
      geetingData.current.style.display = "none";
    }
  };
  return (
    <>
      <center>
        <h1>Testing useRef</h1>
      </center>
      <p>Enter in the text box to test.</p>
      <button onClick={toggle}>toggle</button>
      <input ref={geetingData}></input>
      <button onClick={testing}>Click me</button>
    </>
  );
}

export default App;
