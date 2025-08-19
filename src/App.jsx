import AddTodo from "./components/AddTodo";
import AppName from "./components/AppName";
import TodoItems from "./components/TodoItems";
import "./App.css"
import { useState } from "react";

function App() {
  let [todos, setTodos] = useState([]);
  let addTodo = (task,date,id)=>{
    setTodos([...todos, {task, date, id}]);
    console.log(id);
  }
  let deleteTodo = (id)=>{
    setTodos(todos.filter((el)=>el.id!=id));
  }
  let styles = {textDecorationLine: "line-through"}
  return(
    <center className="to-do-container">
      <AppName/>
      <AddTodo onAdd={addTodo}/>
      {
        todos.map((item)=>(
          <TodoItems key={item.id} item={item.task} date={item.date} onDelete={()=>deleteTodo(item.id)}/>
        ))
      }
    </center>
  )
}

export default App;
