import Data from "./component/data";
let fruits = ["apple", "mango", "banana", "orange", "pineapple", "dragonfruit"];
function App() {
  return (
    <>
      <Data items={fruits}></Data>
    </>
  );
}

export default App;
