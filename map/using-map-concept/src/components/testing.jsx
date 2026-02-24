import style from "./Testing.module.css";
function Testing(props) {
  return <p className={style.text}>My name is {props.name} </p>;
}
export default Testing;
 