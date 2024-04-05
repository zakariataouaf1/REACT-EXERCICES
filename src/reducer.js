export const InitialValues = [];

export default function reducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return [...state, action.payload];
    case "TOGGLE_TODO":
      return state.map((todo) => {
        if (todo.id === action.payload) {
          return { ...todo, completed: !todo.completed };
        }
        return todo;
      });
    case "DELETE_TODO":
      return state.filter((todo) => todo.id !== action.payload);

    case "EDIT_TODO":
      console.log(state, action.payload);
      return state.map((todo) => {
        if (todo.id == action.payload.id) {
          return action.payload; // Merge the existing todo with the updated properties
        }
        return todo;
      });

    default:
      return state;
  }
}
