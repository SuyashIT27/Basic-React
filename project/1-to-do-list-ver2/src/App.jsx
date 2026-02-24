import AppName from "./components/AppName";
import AddComponent from "./components/AddList";
import "./App.css";
import ArrayData from "./components/seriesData";
let data = [
  { name: "Suyash verma", branch: "I.T" },
  { name: "Rohan", branch: "CSE" },
  { name: "Ajay", branch: "M.E" },
];
function App() {
  return (
    <div class="to-do-list">
      <center>
        <AppName />
        <AddComponent></AddComponent>
        <ArrayData items={data}></ArrayData>
      </center>
    </div>
  );
}
export default App;
