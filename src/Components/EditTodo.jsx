import React, { useContext, useRef } from "react";
import { TodoContext } from "../App";
import { useParams } from "react-router-dom";

export default function EditTodo() {
  const nameRef = useRef();
  const descriptionRef = useRef();
  const { editTodo, todos } = useContext(TodoContext);
  const { id } = useParams();
  console.log(todos);

  const todoToBeEdited = todos.find((todo) => todo.id === parseInt(id));
  console.log(todoToBeEdited);

  const inputStyle = {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
    border: "1px solid #ccc",
    borderRadius: "4px",
  };

  const buttonStyle = {
    padding: "8px 16px",
    backgroundColor: "#4caf50",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  };

  const handleEdit = (e) => {
    e.preventDefault();

    const nameValue = nameRef.current.value;
    const descriptionValue = descriptionRef.current.value;
    const dateValue = new Date().toLocaleDateString();

    editTodo({
      id: id,
      name: nameValue,
      description: descriptionValue,
    });

    // Reset input fields after adding todo
    nameRef.current.value = "";
    descriptionRef.current.value = "";
  };

  return (
    <form onSubmit={handleEdit}>
      <label htmlFor="todoTitle">Todo Title:</label>
      <input
        type="text"
        id="todoTitle"
        ref={nameRef}
        style={inputStyle}
        defaultValue={todoToBeEdited ? todoToBeEdited.name : ""}
      />

      <label htmlFor="description">Description:</label>
      <textarea
        id="description"
        cols="30"
        rows="10"
        ref={descriptionRef}
        style={inputStyle}
        defaultValue={todoToBeEdited ? todoToBeEdited.description : ""}
      ></textarea>

      <button type="submit" style={buttonStyle}>
        Add
      </button>
    </form>
  );
}
