import { useReducer } from "react";
import { useState } from "react";
import reducer, { InitialValues } from "./reducer";
import Todo from "./Todo";

function App() {
  const [todos, dispatch] = useReducer(reducer, InitialValues);
  const [name, setName] = useState();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({
      type: "ADD_TODO",
      payload: { id: Date.now(), name: name, complete: false },
    });
  };

  const handleChange = (e) => {
    const todo = e.target.value;
    setName(todo);
  };

  console.log(todos);

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" name="" onChange={handleChange} id="" />
      </form>
      {todos.map((todo) => {
        return <Todo todo={todo} key={todo.id} dispatch={dispatch} />;
      })}
    </div>
  );
}

export default App;
