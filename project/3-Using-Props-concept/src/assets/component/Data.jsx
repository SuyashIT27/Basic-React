function GeetingData(props) {
  return (
    <ul>
      {props.items.map((data) => (
        <li>{data}</li>
      ))}
    </ul>
  );
}
export default GeetingData;
