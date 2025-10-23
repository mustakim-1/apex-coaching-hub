
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Student } from '../../types.ts';

interface StudentLayoutProps {
  children: React.ReactNode;
  onLogout: () => void;
  student: Student;
}

const LogoutIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M7.5 3.75A1.5 1.5 0 0 0 6 5.25v13.5a1.5 1.5 0 0 0 1.5 1.5h6a1.5 1.5 0 0 0 1.5-1.5V15a.75.75 0 0 1 1.5 0v3.75a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3V5.25a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3V9A.75.75 0 0 1 15 9V5.25a1.5 1.5 0 0 0-1.5-1.5h-6Zm10.72 4.72a.75.75 0 0 1 1.06 0l3 3a.75.75 0 0 1 0 1.06l-3 3a.75.75 0 1 1-1.06-1.06l1.72-1.72H9a.75.75 0 0 1 0-1.5h10.94l-1.72-1.72a.75.75 0 0 1 0-1.06Z" clipRule="evenodd"/>
    </svg>
);

const StudentLayout: React.FC<StudentLayoutProps> = ({ children, onLogout, student }) => {
  return (
    <div className="min-h-screen bg-light">
      <header className="bg-white shadow-md sticky top-0 z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
                <div className="flex items-center space-x-8">
                    <h1 className="text-2xl font-bold text-primary">Apex Student Portal</h1>
                    <nav className="hidden md:flex space-x-4">
                        <NavLink to={`/students/${student.id}`} className={({isActive}) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'text-primary' : 'text-gray-500 hover:text-primary'}`}>My Profile</NavLink>
                        <NavLink to="/routines" className={({isActive}) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'text-primary' : 'text-gray-500 hover:text-primary'}`}>My Routines</NavLink>
                        <NavLink to="/notices" className={({isActive}) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'text-primary' : 'text-gray-500 hover:text-primary'}`}>Notices</NavLink>
                    </nav>
                </div>
                <div className="flex items-center space-x-4">
                    <span className="text-sm font-medium text-gray-700">Welcome, {student.name.split(' ')[0]}!</span>
                    <button
                        onClick={onLogout}
                        title="Logout"
                        className="p-2 rounded-full text-gray-500 hover:bg-gray-100 hover:text-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                    >
                        <LogoutIcon className="h-6 w-6" />
                    </button>
                </div>
            </div>
        </div>
      </header>
      <main className="p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
};

export default StudentLayout;