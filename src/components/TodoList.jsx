function TodoList() {
  const tasks = ["Learn React", "Practice JS", "Build Project", "Revise"];

  return (
    <div>
      <h2>Todo List</h2>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            {task} <button>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;