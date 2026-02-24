import { useState } from "react";
import Container from "./container";

function Counter() {
  const [count, setCount] = useState(0);
      if (count == 10) {
    alert("Jai Shree Ram");
  }
  return (
    <Container>
      <h2>Simple counter</h2>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Count
      </button>
      <button
        onClick={() => {
          {
            setCount(0);
          }
        }}
      >
        Reset
      </button>
      <p>Button is pressed {count} times.</p>
    </Container>
  );
}
export default Counter;
