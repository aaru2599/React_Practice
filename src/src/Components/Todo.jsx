import { useState } from "react";

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const handleAdd=()=>{
    setTodos([...todos, input]);
    setInput("");

  }
  const handleRemove=(id)=>{
setTodos(todos.filter((_,index)=>index!==id))
  }
  const handleEdit=(id)=>{
    setInput(todos[id])


  }
  console.log(todos);
  return (
    <div>
      <div>
        <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
     
      </div>
      {todos.map((todo, index)=>{
        return (<div><div key={index}>{todo} </div>
        <button onClick={()=>handleEdit(index)}>Edit</button>  
        <button onClick={()=>handleRemove(index)}>Remove</button></div>)
      })}
    </div>
  );
};

export default Todo;
