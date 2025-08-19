export default function TodoItems({item, date, onDelete}){
  let handleDelete = ()=>{
    onDelete();
  }
  let styles = {
    backgroundColor: "azure",
    borderRadius:"10px",
    padding:"5px"
  }
    return(
      <>
      <div className="row" id="kg-row" style={styles}>
     <div className="col-6">{item}</div>
    <div className="col-4">{date}</div>
    <div className="col-2">
      <button type="button" className="btn btn-danger" id="kg-button" onClick={handleDelete}>Delete</button>
  </div>
  </div>
  <hr></hr>
  </>
    )
}