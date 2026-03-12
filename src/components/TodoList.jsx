import { useState } from 'react';

const initialTodos = [
  {
    id: 1,
    text: "React hooks o'rganish",
    isCompleted: false,
  },
  {
    id: 2,
    text: "Todo app yaratish",
    isCompleted: true,
  },
  {
    id: 3,
    text: "Tailwind CSS ishlatish",
    isCompleted: false,
  },
  {
    id: 4,
    text: "Component yaratishni o'rganish",
    isCompleted: false,
  },
  {
    id: 5,
    text: "State management",
    isCompleted: true,
  },
];

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <div className="flex items-center gap-4 p-4 bg-gray-800/50 rounded-xl hover:bg-gray-800 transition-colors group">

      <button
        onClick={() => onToggle(todo.id)}
        className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${
          todo.isCompleted
            ? 'bg-accent border-accent'
            : 'border-gray-500 hover:border-accent'
        }`}
      >
        {todo.isCompleted && (
          <svg
            className="w-4 h-4 text-dark-bg"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
      </button>


      <span
        className={`flex-1 text-base transition-all duration-200 ${
          todo.isCompleted
            ? 'text-gray-500 line-through'
            : 'text-white'
        }`}
      >
        {todo.text}
      </span>


      <button
        onClick={() => onDelete(todo.id)}
        className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
      </button>
    </div>
  );
};

const TodoList = () => {
  const [todos, setTodos] = useState(initialTodos);
  const [newTodo, setNewTodo] = useState('');


  const handleToggle = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };


  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };


  const handleAddTodo = (e) => {
    e.preventDefault();
    if (newTodo.trim() === '') return;

    const newTodoItem = {
      id: Date.now(),
      text: newTodo.trim(),
      isCompleted: false,
    };

    setTodos([...todos, newTodoItem]);
    setNewTodo('');
  };

  const completedCount = todos.filter((todo) => todo.isCompleted).length;

  return (
    <section className="mt-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Todo List</h2>
        <span className="text-sm text-gray-500">
          {completedCount}/{todos.length} completed
        </span>
      </div>

      <div className="bg-dark-card rounded-2xl p-6">
        {/* Add Todo Form */}
        <form onSubmit={handleAddTodo} className="flex gap-3 mb-6">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Yangi todo qo'shish..."
            className="flex-1 bg-gray-800 text-white px-4 py-3 rounded-xl border border-gray-700 focus:border-accent focus:outline-none transition-colors"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-accent text-dark-bg font-semibold rounded-xl hover:bg-green-400 transition-colors flex items-center gap-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Add
          </button>
        </form>


        <div className="space-y-3">
          {todos.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              Hozircha todo yo'q. Yangi qo'shing!
            </p>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default TodoList;
