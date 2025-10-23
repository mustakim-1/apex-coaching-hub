
import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import MainLayout from './components/layout/MainLayout';
import StudentLayout from './components/layout/StudentLayout';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import StudentProfile from './pages/StudentProfile';
import Attendance from './pages/Attendance';
import Fees from './pages/Fees';
import Routines from './pages/Routines';
import Notices from './pages/Notices';
import Teachers from './pages/Teachers';
import { DataProvider } from './contexts/DataContext';
import { Student } from './types';

type User = {
  type: 'admin' | 'student';
  data: Student | { username: string };
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <DataProvider>
      <div className="min-h-screen text-dark">
        <Routes>
          <Route 
            path="/login" 
            element={currentUser ? <Navigate to="/" /> : <Login onLogin={handleLogin} />} 
          />
          <Route 
            path="/*" 
            element={
              !currentUser ? (
                <Navigate to="/login" />
              ) : currentUser.type === 'admin' ? (
                <MainLayout onLogout={handleLogout}>
                  <Routes>
                    <Route index element={<Dashboard />} />
                    <Route path="students" element={<Students />} />
                    <Route path="students/:studentId" element={<StudentProfile />} />
                    <Route path="attendance" element={<Attendance />} />
                    <Route path="fees" element={<Fees />} />
                    <Route path="routines" element={<Routines />} />
                    <Route path="notices" element={<Notices />} />
                    <Route path="teachers" element={<Teachers />} />
                    <Route path="*" element={<Navigate to="/" />} />
                  </Routes>
                </MainLayout>
              ) : (
                <StudentLayout onLogout={handleLogout} student={currentUser.data as Student}>
                  <Routes>
                    <Route index element={<Navigate to={`/students/${(currentUser.data as Student).id}`} />} />
                    <Route path="students/:studentId" element={<StudentProfile loggedInStudent={currentUser.data as Student} />} />
                    <Route path="routines" element={<Routines />} />
                    <Route path="notices" element={<Notices />} />
                    <Route path="*" element={<Navigate to="/" />} />
                  </Routes>
                </StudentLayout>
              )
            } 
          />
        </Routes>
      </div>
    </DataProvider>
  );
};

export default App;