// App.js
import React, { createContext, useReducer } from "react";
import { Route, BrowserRouter, Routes } from "react-router-dom";
import Layout from "./Components/Layout";
import reducer, { InitialValues } from "./reducer";
import AllTodos from "./Components/AllTodos.jsx";
import AddTodo from "./Components/AddTodo.jsx";
import DoneTodos from "./Components/DoneTodos.jsx";
import OnGoingTodos from "./Components/OnGoingTodos.jsx";
import EditTodo from "./Components/EditTodo.jsx";

// Define the context
export const TodoContext = createContext();

function App() {
  // Define state and actions
  const [todos, dispatch] = useReducer(reducer, InitialValues);

  const addTodo = (todo) => {
    dispatch({
      type: "ADD_TODO",
      payload: todo,
    });
  };

  const deleteTodo = (id) => {
    dispatch({
      type: "DELETE_TODO",
      payload: id,
    });
  };

  const toggleTodo = (id) => {
    dispatch({
      type: "TOGGLE_TODO",
      payload: id,
    });
  };

  const editTodo = (data) => {
    dispatch({
      type: "EDIT_TODO",
      payload: data,
    });
  };

  return (
    <TodoContext.Provider
      value={{ todos, addTodo, deleteTodo, toggleTodo, editTodo }}
    >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<AllTodos />} />
            <Route path="/add" element={<AddTodo />} />
            <Route path="/done" element={<DoneTodos />} />
            <Route path="/ongoing" element={<OnGoingTodos />} />
            <Route path="/edit/:id" element={<EditTodo />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TodoContext.Provider>
  );
}

export default App;
