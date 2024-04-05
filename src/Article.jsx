export default function Todo({ article, dispatch }) {
  return (
    <div className="article-item">
      <li style={{ color: article.complete ? "green" : "red" }}>
        {article.name} | {article.prix}
        <button
          className="toggle-btn"
          onClick={() =>
            dispatch({ type: "TOGGLE_ARTICLE", payload: { id: article.id } })
          }
        >
          Toggle
        </button>
        <button
          className="delete-btn"
          onClick={() =>
            dispatch({ type: "DELETE_ARTICLE", payload: { id: article.id } })
          }
        >
          Delete
        </button>
      </li>
    </div>
  );
}
