import Item from "./item";

const List = ({ item1 }) => {
  return (
    <ul>
      {item1.map(() => (
        <Item key={item1} data={item1}></Item>
      ))}
    </ul>
  );
};
export default List;
