import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Login } from '@/pages/Login';
import { Register } from '@/pages/Register';
import { Dashboard } from '@/pages/Dashboard';
import { Tasks } from '@/pages/Tasks';
import { Deliverables } from '@/pages/Deliverables';
import { PrivateRoute } from '@/components/PrivateRoute';
import { useAuthStore } from '@/stores/authStore';
import StompConnector from '@/components/StompConnector';
import NotificationsBell from '@/components/NotificationsBell';
import NotificationToasts from '@/components/NotificationToasts';

function App() {
  const initializeFromStorage = useAuthStore((state) => state.initializeFromStorage);
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();

  // Initialize authentication from localStorage on app load
  useEffect(() => {
    initializeFromStorage();
  }, [initializeFromStorage]);

  return (
    <>
      <StompConnector />
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto p-4 flex items-center justify-between">
          <div className="text-lg font-semibold">SIAOA</div>
          <div className="flex items-center gap-4">
            <NotificationsBell />
            {user && (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-700">{user.fullName}</span>
                <button
                  onClick={() => {
                    logout();
                    navigate('/login', { replace: true });
                  }}
                  className="text-sm text-gray-600 hover:text-gray-800 px-3 py-2 rounded border border-transparent hover:border-gray-200"
                  title="Logout"
                >
                  Sair
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
      <NotificationToasts />
      <Routes>
        {/* Authentication Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        {/* Task Routes */}
        <Route
          path="/tasks"
          element={
            <PrivateRoute>
              <Tasks />
            </PrivateRoute>
          }
        />
        <Route
          path="/projects/:projectId/tasks"
          element={
            <PrivateRoute>
              <Tasks />
            </PrivateRoute>
          }
        />

        {/* Deliverable Routes */}
        <Route
          path="/deliverables"
          element={
            <PrivateRoute>
              <Deliverables />
            </PrivateRoute>
          }
        />

        {/* Root redirect */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
}

export default App;
