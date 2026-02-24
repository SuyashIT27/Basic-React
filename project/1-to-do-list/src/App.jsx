import AppName from "./components/AppName";
import AddComponent from "./components/AddList";
import Data from "./components/Data";
import "./App.css";
function App() {
  return (
    <div class="to-do-list">
      <center>
        <AppName />
        <AddComponent></AddComponent>
        <Data />
        <div class="container text-center">
          <div class="row">
            <div class="col">complete your homework</div>
            <div class="col-6">30/12/2026</div>
            <div class="col">
              <button type="button" class="btn btn-danger">
                Danger
              </button>
            </div>
          </div>
        </div>
      </center>
    </div>
  );
}
export default App;
