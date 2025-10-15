import { useEffect, useState } from "react";
import { useTodosContext } from "./components/TodosContext.jsx";
import "./App.css";
import Todo from "./components/Todo.jsx";

const App = () => {
  const [content, setContent] = useState("");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [nightMode, setNightMode] = useState(() => {
    const savedMode = localStorage.getItem("mode");
    return savedMode ? JSON.parse(savedMode) : false;
  });

  const { todos, dispatch } = useTodosContext();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (content.trim() === "") return;
    dispatch({ type: "ADD_TODO", payload: content });
    setContent("");
    setSearch("");
  };

  let filteredTodos = todos.filter((todo) => {
    if (filter === "Completed") return todo.completed;
    if (filter === "Pending") return !todo.completed;
    return true;
  });

  if (search.trim() !== "") {
    filteredTodos = filteredTodos.filter((todo) =>
      todo.content.toLowerCase().includes(search.toLowerCase())
    );
  }

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    localStorage.setItem("mode", JSON.stringify(nightMode));
  }, [nightMode]);

  return (
    <div
      className={`min-h-screen  w-full p-2 sm:p-4 md:p-6 dark:bg-gray-800 relative
      ${nightMode ? "dark text-white" : ""}
    `}
    >
      <h1 className="text-2xl font-bold mb-2">Todo App</h1>
      {/* TOGGLE MODE LOGIC.... */}
      <div
        className="absolute top-4 right-8 flex items-center gap-2 cursor-pointer"
        onClick={() => setNightMode(!nightMode)}
      >
        {!nightMode ? (
          <i className="fa-solid fa-toggle-off text-2xl font-bold"></i>
        ) : (
          <i className="fa-solid fa-toggle-on text-2xl font-bold"></i>
        )}
      </div>
      <div className="h-[90%] w-full text-black max-w-4xl mx-auto p-2 sm:p-4 bg-blue-200 mt-2 rounded-lg flex flex-col">
        <form
          className="flex flex-col sm:flex-row items-center gap-2 mb-4"
          onSubmit={handleSubmit}
        >
          <input
            className="flex-1 rounded-lg px-4 py-2 h-[44px] border-b-2 border-black min-w-[140px]"
            type="text"
            placeholder="Add a Todo..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button
            type="submit"
            disabled={content.length <= 0}
            className="rounded-lg bg-amber-400 hover:bg-amber-500 text-white font-bold px-4 py-2 h-[44px] shadow-md border transition-all duration-200 w-full sm:w-auto"
          >
            Add
          </button>
          <input
            type="search"
            placeholder="Search Here..."
            value={search}
            onChange={handleSearch}
            className="rounded-lg px-4 py-2 h-[44px] border-b-2 border-black focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all w-full sm:w-[200px]"
          />
        </form>
        <div className="todos overflow-y-scroll scrollbar-hide  flex flex-col gap-2 h-full m-2 p-2 bg-white rounded shadow">
          <div className="mb-2 flex items-center py-1 justify-between px-2 border-b border-gray-400 sticky">
            <span>Todo : {filteredTodos.length}</span>
            <div className="flex gap-2 items-center">
              Filter By :
              <button
                onClick={() => setFilter("All")}
                className="bg-blue-300 py-1 px-2 rounded cursor-pointer hover:bg-blue-400"
              >
                All
              </button>
              <button
                onClick={() => setFilter("Pending")}
                className="bg-red-300 py-1 px-2 rounded cursor-pointer hover:bg-red-400"
              >
                Pending
              </button>
              <button
                onClick={() => setFilter("Completed")}
                className="bg-green-300 py-1 px-2 rounded cursor-pointer hover:bg-green-400"
              >
                Completed
              </button>
            </div>
          </div>
          {!filteredTodos || filteredTodos.length === 0 ? (
            <div className="ml-2">There are no todos...</div>
          ) : (
            filteredTodos.map((todo) => <Todo key={todo.id} todo={todo} />)
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
