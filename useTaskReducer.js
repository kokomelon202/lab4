export const initialState = {
  tasks: []
};

export function taskReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return {
        tasks: [...state.tasks, action.payload]
      };

    case "DELETE":
      return {
        tasks: state.tasks.filter(task => task.id !== action.payload)
      };

    case "TOGGLE":
      return {
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { ...task, done: !task.done }
            : task
        )
      };

    default:
      return state;
  }
}
