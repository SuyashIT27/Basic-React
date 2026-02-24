import Data from "./Data";
function ArrayData({ items }) {
  return (
    <>
      {items.map((item) => {
        <Data name={item.name} branch={item.branch} />;
      })}
    </>
  );
}
export default ArrayData;
