import style from "./Item.module.css";
function Item(data) {
  return <li className={style.li}>{data}</li>;
}
export default Item;
