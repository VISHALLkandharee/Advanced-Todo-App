import React, { useState } from "react";
import { useTodosContext } from "./TodosContext";

const Todo = ({ todo }) => {
  const { dispatch } = useTodosContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(todo.content);

  const handleEditing = (e) => {
    e.stopPropagation();
    setIsEditing(true);
    setEditedContent(todo.content);
  };

  const handleSaveEdit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    e.stopPropagation();
    if (editedContent.trim() && editedContent !== todo.content) {
      dispatch({
        type: "EDIT_TODO",
        payload: { id: todo.id, content: editedContent },
      });
    }
    setIsEditing(false);
  };

  return (
    <div
      onClick={() => {
        if (isEditing) return;
        dispatch({ type: "TOGGLE_COMPLETE", payload: todo.id });
      }}
      key={todo.id}
      className={`w-full font-medium overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:w-[90%] mx-auto group p-2 sm:p-3 flex flex-col sm:flex-row justify-between items-center border-b rounded border-gray-300 transition-all duration-200 ease-in hover:bg-gray-200 cursor-pointer hover:scale-[1.01] hover:shadow-md
    ${todo.completed ? "text-gray-400 capitalize" : ""}`}
    >
      {isEditing && !todo.completed ? (
        <form
          onSubmit={handleSaveEdit}
          onClick={(e) => e.stopPropagation()}
          className="flex w-full sm:w-[80%] gap-1 sm:gap-3 mb-2 sm:mb-0"
        >
          <input
            type="text"
            className="flex-1 rounded border px-2 py-2 text-base sm:text-lg"
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
            autoFocus
          />
          <button
            type="submit"
            className="px-3 py-2 bg-blue-400 text-white rounded text-sm sm:text-base"
          >
            Save
          </button>
        </form>
      ) : (
        <div className="flex-1 text-base sm:text-lg break-words">
          {todo.content}
        </div>
      )}

      <div className="btnContainer flex gap-1 sm:gap-2 mt-2 sm:mt-0">
        {!isEditing && !todo.completed && (
          <button
            className="p-2 font-bold opacity-0 group-hover:opacity-100 transition-all cursor-pointer hover:text-gray-500"
            onClick={handleEditing}
          >
            <i className="fa-solid fa-pen-to-square"></i>
          </button>
        )}
        <button
          onClick={() =>
            dispatch({ type: "DELETE_TODO", payload: { id: todo.id } })
          }
          className="p-2 font-bold opacity-0 group-hover:opacity-100 transition-all cursor-pointer hover:text-gray-500"
        >
          <i className="fa-solid fa-trash"></i>
        </button>
      </div>
    </div>
  );
};

export default Todo;
