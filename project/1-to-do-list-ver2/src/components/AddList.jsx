
function AddComponent() {
  return (
    <div class="container text-center">
      <div class="row">
        <div class="col">
          <input type="text" placeholder="Enter the name " />
        </div>
        <div class="col-6">
          <input type="date"></input>
        </div>
        <div class="col">
          <button type="button" class="btn btn-success">
            Success
          </button>
        </div>
      </div>
    </div>
  );
}
export default AddComponent;
