import styles from "./container.module.css";
function Container(props) {
  return <div id={styles.mainStyle}>{props.children};</div>;
}
export default Container;
