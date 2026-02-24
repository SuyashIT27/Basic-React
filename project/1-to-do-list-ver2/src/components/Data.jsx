function Data(props) {
  return (
    <div class="container text-center">
      <div class="row">
        <div className="col">{props.name}</div>
        <div className="col-6">{props.branch}</div>
        <div className="col">
          <button type="button" class="btn btn-danger">
            Danger
          </button>
        </div>
      </div>
    </div>
  );
}
export default Data;
