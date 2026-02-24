let pressButtons = [
  "+",
  "1",
  "2",
  "-",
  "3",
  "4",
  "/",
  "5",
  "6",
  "*",
  "7",
  "9",
  "=",
  "C",
  "DELETE",
];
function Buttons({ onBtnClick }) {
  return (
    <div className="button-container">
      {pressButtons.map((item) => (
        <button value={item} className={item} onClick={() => onBtnClick(item)}>
          {item}
        </button>
      ))}
    </div>
  );
}
export default Buttons;
