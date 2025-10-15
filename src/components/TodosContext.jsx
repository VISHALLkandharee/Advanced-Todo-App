import React, { createContext, useContext, useEffect } from "react";

export const TodosContext = createContext();

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_TODO":
      return {
        ...state,
        todos: [
          ...state.todos,
          { id: Date.now(), content: action.payload, completed: false },
        ],
      };
    case "TOGGLE_COMPLETE":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      };
    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload.id),
      };

    case "EDIT_TODO":
      return {
        ...state,
        todos : state.todos.map((todo) => todo.id === action.payload.id ? {...todo, content : action.payload.content} : todo)
      }
    default:
      return state;
  }
};

const getInitialTodos = () => {
  const storedTodos = localStorage.getItem("todos");
  return storedTodos ? { todos: JSON.parse(storedTodos) } : { todos: [] };
};

export const TodosProvider = ({ children }) => {
  const [state, dispatch] = React.useReducer(
    reducer,
    { todos: [] },
    getInitialTodos
  );

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(state.todos));
  }, [state.todos]);

  return (
    <TodosContext.Provider value={{ todos: state.todos, dispatch }}>
      {children}
    </TodosContext.Provider>
  );
};

export const useTodosContext = () => useContext(TodosContext);
