import { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './contexts/AuthContext';
import Login from './pages/Login';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import DepartmentAdminDashboard from './pages/DepartmentAdminDashboard';

const App = () => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div className="flex justify-center items-center" style={{ minHeight: '100vh' }}>Loading...</div>;

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />

      <Route path="/" element={
        user ? (
          user.role === 'super_admin' ? (
            <Navigate to="/super-admin" />
          ) : (
            <Navigate to="/department-admin" />
          )
        ) : (
          <Navigate to="/login" />
        )
      } />

      <Route path="/super-admin/*" element={
        user && user.role === 'super_admin' ? <SuperAdminDashboard /> : <Navigate to="/login" />
      } />

      <Route path="/department-admin/*" element={
        user && user.role === 'department_admin' ? <DepartmentAdminDashboard /> : <Navigate to="/login" />
      } />
    </Routes>
  );
};

export default App;
