import React, { useContext, useRef } from "react";
import { TodoContext } from "../App";

export default function AddTodo() {
  const nameRef = useRef();
  const descriptionRef = useRef();
  const { addTodo } = useContext(TodoContext);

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

  const handleSubmit = (e) => {
    e.preventDefault();

    const nameValue = nameRef.current.value;
    const descriptionValue = descriptionRef.current.value;
    const dateValue = new Date().toLocaleDateString();

    addTodo({
      id: Date.now(),
      name: nameValue,
      description: descriptionValue,
      date: dateValue,
      completed: false,
    });

    // Reset input fields after adding todo
    nameRef.current.value = "";
    descriptionRef.current.value = "";
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="todoTitle">Todo Title:</label>
      <input type="text" id="todoTitle" ref={nameRef} style={inputStyle} />

      <label htmlFor="description">Description:</label>
      <textarea
        id="description"
        cols="30"
        rows="10"
        ref={descriptionRef}
        style={inputStyle}
      ></textarea>

      <button type="submit" style={buttonStyle}>
        Add
      </button>
    </form>
  );
}
