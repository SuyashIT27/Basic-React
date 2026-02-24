import Container from "./conatiner";
import styles from "./data.module.css";
function Data() {
  return (
    <Container>
      <h1 id={styles.heading}>Suyash Verma</h1>
      <p id={styles.para}>
        Hello, my name is suyash verma i am B.Tech Student from abes
        engineeering college currently i am in third year.
      </p>
      <ul className="list">
        <li>Coading</li>
        <li>Reading manga</li>
        <li>Knowing about how things works</li>
      </ul>
    </Container>
  );
}
export default Data;
