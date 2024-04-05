import { useContext } from "react";
import styles from "./styles/all-articles.module.css";
import { TodoContext } from "../App";
import Todo from "./Todo";
export default function DoneTodos() {
  const { todos, deleteTodo, toggleTodo } = useContext(TodoContext);
  const doneTodos = todos.filter((todo) => todo.completed === true);
  const handleDone = (id) => {
    toggleTodo(id);
  };
  const handleDelete = (id) => {
    const accepted = window.confirm(
      "Voulez vous vraiment supprimer la tache ?"
    );
    if (accepted) {
      deleteTodo(id);
    }
    return false;
  };

  return (
    <div className={styles.all_articles_container}>
      <h1>Todos terminés </h1>
      <div className={styles.articles}>
        {doneTodos.map((todo, key) => (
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
