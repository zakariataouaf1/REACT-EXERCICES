import { Link, NavLink } from "react-router-dom";
import styles from "./styles/all-articles.module.css";
import { TodoContext } from "../App";
import { useContext } from "react";
import Todo from "./Todo";

export default function AllTodos() {
  const handleDelete = (id) => {
    const accepted = window.confirm(
      "Voulez vous vraiment supprimer la tache ?"
    );
    if (accepted) {
      deleteTodo(id);
    }
    return false;
  };
  const { todos, deleteTodo, toggleTodo } = useContext(TodoContext);
  console.log(todos);

  const handleDone = (id) => {
    toggleTodo(id);
  };
  return (
    <div className={styles.all_articles_container}>
      <h1>Tous les taches </h1>
      <div className={styles.articles}>
        {todos.map((todo, key) => (
          <Todo
            key={key}
            todo={todo}
            handleDone={handleDone}
            handleDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}
