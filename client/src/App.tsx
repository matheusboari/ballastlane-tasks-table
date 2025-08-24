import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TasksTable } from "./components/TasksTable";

// Configuração do React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

// Toast Component
const Toast: React.FC<{
  message: string;
  isVisible: boolean;
  onClose: () => void;
}> = ({ message, isVisible, onClose }) => {
  if (!isVisible) return null;

  return (
    <div className="fixed top-4 right-4 z-[9999] animate-slide-in">
      <div className="bg-red-500 text-white px-6 py-4 rounded-lg shadow-lg border border-red-600 flex items-center space-x-3">
        <svg
          className="w-5 h-5 text-red-100"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"
          />
        </svg>
        <span className="font-medium">{message}</span>
        <button
          onClick={onClose}
          className="ml-4 text-red-100 hover:text-white transition-colors"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  const [userId, setUserId] = useState("user123");
  const [userIdError, setUserIdError] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleUserIdChange = (value: string) => {
    setUserId(value);
    if (userIdError && value.trim()) {
      setUserIdError(false);
    }
  };

  const validateUserId = (): boolean => {
    if (!userId.trim()) {
      setUserIdError(true);
      setShowToast(true);
      // Auto-hide toast after 5 seconds
      setTimeout(() => setShowToast(false), 5000);
      return false;
    }
    return true;
  };

  const closeToast = () => {
    setShowToast(false);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {/* Toast */}
        <Toast
          message="Please enter a User ID to create tasks"
          isVisible={showToast}
          onClose={closeToast}
        />

        {/* Header */}
        <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-gray-200/50 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row justify-between items-center py-4 sm:py-6 space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-200">
                  <span className="text-white font-bold text-xl">T</span>
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                    Tasks Manager
                  </h1>
                  <p className="text-sm text-gray-500 mt-1">
                    Organize your tasks efficiently
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
                <label
                  htmlFor="userId"
                  className="text-sm font-medium text-gray-700 whitespace-nowrap"
                >
                  User ID:
                </label>
                <div className="relative">
                  <input
                    id="userId"
                    type="text"
                    value={userId}
                    onChange={(e) => handleUserIdChange(e.target.value)}
                    className={`px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm hover:shadow-md transition-all duration-200 min-w-[200px] ${
                      userIdError
                        ? "border-red-500 focus:ring-red-500 bg-red-50"
                        : "border-gray-300"
                    }`}
                    placeholder="Enter user ID"
                  />
                  {userIdError && (
                    <div className="absolute -bottom-6 left-0 text-xs text-red-600">
                      User ID is required
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Info Card */}
          <div className="mb-8">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/50 rounded-2xl p-6 shadow-lg">
              <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-4 lg:space-y-0 lg:space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                    <svg
                      className="h-6 w-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Task Management System
                  </h3>
                  <div className="text-gray-700 space-y-2">
                    <p className="text-sm leading-relaxed">
                      This is a complete CRUD task system implemented with
                      React, TypeScript and Node.js. Manage your tasks
                      efficiently with a modern and responsive interface.
                    </p>
                    <div className="flex flex-wrap gap-4 text-xs">
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        <span>
                          <strong>Credentials:</strong> Use any valid string in
                          the User ID field (e.g., "user123")
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        <span>
                          <strong>Note:</strong> The backend will automatically
                          create users as needed
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tasks Table */}
          <TasksTable userId={userId} onUserIdValidation={validateUserId} />
        </main>
      </div>
    </QueryClientProvider>
  );
};
