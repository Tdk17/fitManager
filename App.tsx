
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import LoginScreen from './features/auth/LoginScreen';
import RegisterScreen from './features/auth/RegisterScreen';
import DashboardScreen from './features/dashboard/DashboardScreen';
import StudentListScreen from './features/students/StudentListScreen';
import StudentDetailScreen from './features/students/StudentDetailScreen';
import ScheduleScreen from './features/schedule/ScheduleScreen';
import PaymentScreen from './features/payments/PaymentScreen';
import WorkoutScreen from './features/workouts/WorkoutScreen';
import Sidebar from './components/Sidebar';
import BottomNav from './components/BottomNav';

const AppContent: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('isAuth') === 'true';
  });
  const location = useLocation();
  const isAuthPage = ['/login', '/register'].includes(location.pathname);

  useEffect(() => {
    const auth = localStorage.getItem('isAuth') === 'true';
    setIsAuthenticated(auth);
  }, [location]);

  if (!isAuthenticated && !isAuthPage) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background text-white overflow-hidden">
      {!isAuthPage && <Sidebar />}
      
      <main className={`flex-1 overflow-y-auto pb-20 md:pb-0 ${!isAuthPage ? 'md:pl-0' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/login" element={<LoginScreen onLogin={() => setIsAuthenticated(true)} />} />
            <Route path="/register" element={<RegisterScreen />} />
            <Route path="/dashboard" element={<DashboardScreen />} />
            <Route path="/students" element={<StudentListScreen />} />
            <Route path="/students/:id" element={<StudentDetailScreen />} />
            <Route path="/schedule" element={<ScheduleScreen />} />
            <Route path="/payments" element={<PaymentScreen />} />
            <Route path="/workouts" element={<WorkoutScreen />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>
      </main>

      {!isAuthPage && <BottomNav />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;
