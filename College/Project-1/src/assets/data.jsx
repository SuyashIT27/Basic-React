import Container from "./container";
import List from "./ItemList";
let names = ["Suyash Verma", "piyush", "Sachin", "shivam", "Hariom", "shivam"];
function Data() {
  return (
    <Container>
      <p>ABES ENGINEERING COLLEGE</p>
      <hr></hr>
      <List getData={names}></List>

      <footer>
        <h5>Design by Namanpreet</h5>
      </footer>
    </Container>
  );
}
export default Data;
