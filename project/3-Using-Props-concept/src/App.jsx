import GeetingData from "./assets/component/Data";
import WelcomeMessage from "./assets/component/Hello";
let list = ["Java", "React", "JavaScript", "Mongo"];
function App() {
  return (
    <>
      <center>
        <WelcomeMessage></WelcomeMessage>
        <GeetingData items={list}></GeetingData>
      </center>
    </>
  );
}

export default App;
