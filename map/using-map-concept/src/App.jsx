import ErrorMessage from "./components/ErrorMeaage";
import List from "./components/list";
import Testing from "./components/testing";
//let fruits = ["apple", "mango", "banana", "orange", "berry1"];
let name="Suyash Verma";
function App() {
  return (
    <>
      <p>The list of the good fruits are:-</p>
      {/* <ErrorMessage item={fruits}></ErrorMessage>
      <List item1={fruits}></List> */}
      <Testing name={name}></Testing>
    </>
  );
}
export default App;
// map render list from the array data.
// we need to give each ement of map a id for that we can use key.
// use ClassName insted of class to avoid error .
