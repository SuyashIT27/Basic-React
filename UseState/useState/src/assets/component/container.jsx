import styles from "./container.module.css";
function Container(props) {
  return <div className={styles.box}>{props.children}</div>;
}
export default Container;
