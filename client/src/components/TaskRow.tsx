import React from "react";
import { format, parseISO } from "date-fns";
import { Task, TaskStatus } from "../types/task";

interface TaskRowProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
  isUpdatingStatus: boolean;
}

export const TaskRow: React.FC<TaskRowProps> = ({
  task,
  onEdit,
  onDelete,
  onStatusChange,
  isUpdatingStatus,
}) => {
  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case TaskStatus.TODO:
        return "status-badge status-todo";
      case TaskStatus.IN_PROGRESS:
        return "status-badge status-in-progress";
      case TaskStatus.DONE:
        return "status-badge status-done";
      default:
        return "status-badge status-todo";
    }
  };

  const isOverdue =
    parseISO(task.dueDate) < new Date() && task.status !== TaskStatus.DONE;

  return (
    <tr className="table-row">
      {/* Task */}
      <td className="table-cell">
        <div className="flex flex-col space-y-2">
          <div className="font-medium text-gray-900">{task.title}</div>
          {task.description && (
            <div className="text-sm text-gray-600 max-w-xs">
              {task.description.length > 100
                ? `${task.description.substring(0, 100)}...`
                : task.description}
            </div>
          )}
        </div>
      </td>

      {/* Status */}
      <td className="table-cell">
        <select
          value={task.status}
          onChange={(e) =>
            onStatusChange(task.id, e.target.value as TaskStatus)
          }
          disabled={isUpdatingStatus}
          className={`px-4 py-2 text-sm font-medium rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 cursor-pointer ${getStatusColor(
            task.status
          )}`}
        >
          <option value={TaskStatus.TODO}>📋 To Do</option>
          <option value={TaskStatus.IN_PROGRESS}>🔄 In Progress</option>
          <option value={TaskStatus.DONE}>✅ Done</option>
        </select>
      </td>

      {/* Due Date */}
      <td className="table-cell">
        <div className="flex flex-col space-y-2">
          <div
            className={`text-sm font-medium ${
              isOverdue ? "text-red-600" : "text-gray-900"
            }`}
          >
            {format(parseISO(task.dueDate), "MM/dd/yyyy")}
          </div>
          {isOverdue && (
            <span className="text-xs bg-red-100 text-red-800 px-3 py-1 rounded-full border border-red-200 font-medium">
              ⚠️ Overdue
            </span>
          )}
        </div>
      </td>

      {/* Ações */}
      <td className="table-cell">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => onEdit(task)}
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg transition-all duration-200 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isUpdatingStatus}
            title="Edit task"
          >
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
            Edit
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-red-600 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 rounded-lg transition-all duration-200 hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isUpdatingStatus}
            title="Delete task"
          >
            <svg
              className="w-4 h-4 mr-1"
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
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
};
