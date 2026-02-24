let data = new Date();
let hour = data.getHours();
let minute = data.getMinutes();
let second = data.getSeconds();
function CurrentData() {
  return (
    <p>
      right now the time in India is {hour}:{minute}:{second}.
    </p>
  );
}
export default CurrentData;
