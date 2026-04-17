import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Login from '../../admin-panel/src/components/pages/Login';
import Dashboard from '../../admin-panel/src/components/pages/Dashboard';
import DashboardHome from '../../admin-panel/src/components/pages/DashboardHome';
import ProviderRegister from '../../admin-panel/src/components/pages/ProviderRegister';
import ProviderInfo from '../../admin-panel/src/components/pages/ProviderInfo';
import BookingRequest from '../../admin-panel/src/components/pages/BookingRequest';
// import Blog from '../../admin-panel/src/components/pages/Blogpage';
import './App.css';
import Blog from '../../admin-panel/src/components/pages/Blogpage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="register" element={<ProviderRegister />} />
          <Route path="info" element={<ProviderInfo />} />
          <Route path="booking" element={<BookingRequest />} />
          <Route path="blog" element={<Blog />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;