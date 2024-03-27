export default function Todo({ todo, dispatch }) {
  return (
    <div>
      <span style={{ color: todo.complete ? "green" : "red" }}>
        {todo.name}
      </span>
      <button
        onClick={() =>
          dispatch({ type: "TOGGLE_TODO", payload: { id: todo.id } })
        }
      >
        Complete
      </button>
      <button
        onClick={() =>
          dispatch({ type: "DELETE_TODO", payload: { id: todo.id } })
        }
      >
        Delete
      </button>
    </div>
  );
}
