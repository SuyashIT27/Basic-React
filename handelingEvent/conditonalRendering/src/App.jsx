import { useRef, useState } from "react";

function App() {
  const [getData, setData] = useState();
  const respense = useRef();
  function fetching() {
    if (respense.current.value == "yes") {
      setData("OOH thats good");
    } else {
      setData("Aree kya hua");
    }
  }
  return (
    <>
      <h1>I am testting the conditional rendering.</h1>
      <input ref={respense} placeholder="Are you ok"></input>
      <button onClick={fetching}>Submit</button>
      <p>{getData}</p>
    </>
  );
}

export default App;
