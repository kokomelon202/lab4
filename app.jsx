import {
  useState,
  useEffect,
  useReducer,
  useRef,
  useMemo,
  useCallback
} from "react";

import { TaskContext } from "./context/TaskContext";
import { taskReducer, initialState } from "./hooks/useTaskReducer";
import TaskList from "./components/TaskList";

function App() {
  // 🔹 useReducer
  const [state, dispatch] = useReducer(taskReducer, initialState);

  // 🔹 useState
  const [text, setText] = useState("");

  // 🔹 useRef
  const inputRef = useRef(null);

  // 🔹 useEffect
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // 🔹 useCallback
  const addTask = useCallback(() => {
    if (text.trim() === "") return;

    dispatch({
      type: "ADD",
      payload: {
        id: Date.now(),
        text: text,
        done: false
      }
    });

    setText("");
  }, [text, dispatch]);

  // 🔹 useMemo
  const completedTasks = useMemo(() => {
    return state.tasks.filter(task => task.done).length;
  }, [state.tasks]);

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      <div style={{ padding: "20px" }}>
        <h1>Smart Task Manager</h1>

        <input
          ref={inputRef}
          type="text"
          placeholder="Enter task"
          value={text}
          onChange={(e) => setText(e.target.value)}
        
        />

        <button onClick={addTask} style={{ marginLeft: "10px" }}>
          Add Task
        </button>

        <h3>Total Tasks: {state.tasks.length}</h3>
        <h3>Completed Tasks: {completedTasks}</h3>

        <TaskList />
      </div>
    </TaskContext.Provider>
  );
}

export default App;

