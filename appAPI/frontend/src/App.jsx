import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodos, addTodo } from "./store/todoSlice";

function App() {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();
  const todos = useSelector(state => state.todo.todos);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const handleAdd = () => {
    dispatch(addTodo(title));
    setTitle("");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-4">Todo App</h1>

        <input
          className="border p-2 w-full mb-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter todo"
        />

        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add Todo
        </button>

        <ul className="mt-4">
          {todos.map(todo => (
            <li key={todo._id} className="border-b py-2">
              {todo.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
