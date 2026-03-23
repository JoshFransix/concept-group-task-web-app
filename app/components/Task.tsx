"use client";
import useStore from "../store";

export interface TaskProps {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

const Task = ({ userId, id, title, completed }: TaskProps) => {
  const toggleComplete = () => {
    useStore.setState({
      tasks: useStore
        .getState()
        .tasks.map((t) => (t.id === id ? { ...t, completed: !completed } : t)),
    });
  };

  return (
    <div className="border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all rounded-lg p-5 bg-white">
      <div className="flex items-start gap-3">
        <button
          onClick={toggleComplete}
          className={`mt-1 shrink-0 w-5 h-5 rounded border-2 transition-all ${
            completed
              ? "bg-green-500 border-green-500"
              : "border-gray-300 hover:border-blue-400"
          }`}
        >
          {completed && (
            <svg
              className="w-full h-full text-white"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M5 13l4 4L19 7"></path>
            </svg>
          )}
        </button>
        <div className="flex-1">
          <h3
            className={`font-semibold text-gray-800 mb-2 ${
              completed ? "line-through text-gray-400" : ""
            }`}
          >
            {title}
          </h3>
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <span>User: {userId}</span>
            <span
              className={`px-2 py-1 rounded text-xs font-medium ${
                completed
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {completed ? "Completed" : "Pending"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Task;
