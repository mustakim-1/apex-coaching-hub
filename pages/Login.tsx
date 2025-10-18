
import React, { useState } from 'react';
// Update the import path if Card is located elsewhere, for example:
// If Card.tsx exists in ../components/ui/, use:
// import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '', ...props }) => (
  <div className={`rounded-xl shadow-lg bg-white ${className}`} {...props}>
    {children}
  </div>
);

// export default Card; // Removed to avoid multiple default exports
// Or, if you need to create Card.tsx, see below.
// Or, if the file is missing, create Card.tsx in ../components/ui/ with a basic Card component:
import { useData } from '../contexts/DataContext';
import { Student } from '../types';

type User = {
  type: 'admin' | 'student';
  data: Student | { username: string };
};

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [loginType, setLoginType] = useState<'admin' | 'student'>('admin');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { getStudentByRoll } = useData();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (loginType === 'admin') {
      if (username === 'admin' && password === 'password') {
        onLogin({ type: 'admin', data: { username: 'admin' } });
      } else {
        setError('Invalid credentials. Use admin/password.');
      }
    } else {
      const student = getStudentByRoll(Number(username));
      if (student && password === 'password') { // Using 'password' for all students for demo
        onLogin({ type: 'student', data: student });
      } else {
        setError('Invalid Roll No. or Password. Use a valid Roll No. and "password".');
      }
    }
  };

  const TabButton: React.FC<{ type: 'admin' | 'student' }> = ({ type }) => (
    <button
      onClick={() => {
        setLoginType(type);
        setError('');
        setUsername('');
        setPassword('');
      }}
      className={`w-full py-2.5 text-sm font-medium leading-5 rounded-lg
        ${loginType === type ? 'bg-primary text-white shadow' : 'text-gray-700 hover:bg-gray-200'}
        focus:outline-none focus:ring-2 ring-offset-2 ring-primary-light`}
    >
      {type.charAt(0).toUpperCase() + type.slice(1)} Login
    </button>
  );

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url('https://picsum.photos/seed/bg/1920/1080')", filter: 'blur(4px)'}}></div>
      <div className="absolute inset-0 bg-black opacity-50"></div>
       
      <Card className="w-full max-w-md animate-fade-in relative z-10 !bg-white/90 backdrop-blur-sm">
        <div className="p-8">
          <h1 className="text-4xl font-bold text-center text-primary mb-2">Apex Coaching Hub</h1>
          <p className="text-center text-gray-600 mb-6">Welcome! Please sign in.</p>
          
          <div className="w-full max-w-md px-2 py-1 mb-6 space-x-1 bg-gray-200 rounded-xl flex">
            <TabButton type="admin" />
            <TabButton type="student" />
          </div>

          {error && <p className="bg-red-100 text-danger p-3 rounded-lg mb-4 text-center text-sm">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                {loginType === 'admin' ? 'Username' : 'Roll Number'}
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                placeholder={loginType === 'admin' ? 'admin' : 'e.g., 101'}
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                placeholder="password"
                required
              />
            </div>
            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark transition-transform duration-200 hover:scale-105"
              >
                Sign in
              </button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  );
};

export default Login;