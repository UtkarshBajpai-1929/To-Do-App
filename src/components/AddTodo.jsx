import { useState, useRef } from "react"
 import { v4 as uuidv4 } from 'uuid';

export default function AddTodo({onAdd}){
  let [newTask, setNewTask] = useState("");
  let [date, setDate]= useState("");
  const noOfUpdates = useRef(0);

    let handleAdd = ()=>{
    if(newTask && date){
    onAdd(newTask,date,uuidv4());
    setNewTask("");
    setDate("");
  }
  }

  let updateNewTodo = (event)=>{
    setNewTask(event.target.value);
  }
  let updDate = (event)=>{
    setDate(event.target.value);
  }
  let handleSubmit = (event)=>{
    event.preventDefault();
  }
    return(
     <>
      <form className="Form" onSubmit={handleSubmit}>
    <div className="row" id="kg-row">
    <div className="col-6"><input type="text" placeholder="Enter to-do" onChange={updateNewTodo} value={newTask}></input></div>
    <div className="col-4"><input type="date" placeholder="enter date" value={date} onChange={updDate}></input></div>
    <div className="col-2"><button 
    type="submit"
     className="btn btn-success"
      id="kg-button" 
      onClick={handleAdd}>
        Add
      </button></div>
  </div>
   </form>
  <hr></hr>
  </>
    )
}