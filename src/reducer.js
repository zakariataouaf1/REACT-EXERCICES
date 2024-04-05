export const InitialValues = [
  {
    id: Date.now() + 1,
    name: "Do the dishes",
    description:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quisquamarchitecto illum veritatis, exercitationem ",
    date: new Date().toLocaleDateString(),
    completed: false,
  },
  {
    id: Date.now() + 2,
    name: "Clean the house",
    description:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quisquamarchitecto illum veritatis, exercitationem ",
    date: new Date().toLocaleDateString(),

    completed: true,
  },
  {
    id: Date.now() + 3,
    name: "Make dinner",
    description:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quisquamarchitecto illum veritatis, exercitationem ",
    date: new Date().toLocaleDateString(),

    completed: true,
  },
  {
    id: Date.now() + 4,
    name: "Take out the trash",
    description:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quisquamarchitecto illum veritatis, exercitationem ",
    date: new Date().toLocaleDateString(),

    completed: false,
  },
];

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
          return action.payload;
        }
        return todo;
      });

    default:
      return state;
  }
}
