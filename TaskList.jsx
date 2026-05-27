import { useTasks } from "../hooks/useTasks";

function TaskList() {
  const { state, dispatch } = useTasks();

  if (state.tasks.length === 0) {
    return <p>No tasks yet. Add one above.</p>;
  }

  return (
    <ul style={{ paddingLeft: 0, listStyle: "none" }}>
      {state.tasks.map(task => (
        <li
          key={task.id}
          style={{
            marginBottom: "10px",
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}
        >
          <span
            onClick={() => dispatch({ type: "TOGGLE", payload: task.id })}
            style={{
              textDecoration: task.done ? "line-through" : "none",
              cursor: "pointer",
              flex: 1
            }}
          >
            {task.text}
          </span>

          <button
            onClick={() => dispatch({ type: "DELETE", payload: task.id })}
            style={{ padding: "4px 8px" }}
          >
            ❌
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
