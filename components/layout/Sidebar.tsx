
import React from 'react';
import { NavLink } from 'react-router-dom';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onLogout: () => void;
}

const HomeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.69Z" />
        <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
    </svg>
);

const StudentsIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M4.5 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM14.25 8.625a3.375 3.375 0 1 1 6.75 0 3.375 3.375 0 0 1-6.75 0ZM1.5 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63A13.067 13.067 0 0 1 8.25 22.5a13.067 13.067 0 0 1-6.685-2.624.75.75 0 0 1-.363-.63V19.125ZM15.75 17.5a5.625 5.625 0 0 1 11.25 0v3.284c0 .351-.136.686-.38.935a6.007 6.007 0 0 1-4.242 1.766 6.007 6.007 0 0 1-4.242-1.766.998.998 0 0 1-.38-.935V17.5Z"/>
    </svg>
);

const AttendanceIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm.53 5.47a.75.75 0 0 0-1.06 0l-3 3a.75.75 0 1 0 1.06 1.06l1.72-1.72v5.69a.75.75 0 0 0 1.5 0v-5.69l1.72 1.72a.75.75 0 1 0 1.06-1.06l-3-3Z" clipRule="evenodd" />
    </svg>
);

const FeesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M4.5 3.75a3 3 0 0 0-3 3v.75h21v-.75a3 3 0 0 0-3-3h-15Z" />
        <path fillRule="evenodd" d="M22.5 9.75h-21v7.5a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3v-7.5Zm-18 3.75a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 0 1.5h-6a.75.75 0 0 1-.75-.75Zm.75 2.25a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3Z" clipRule="evenodd" />
    </svg>
);

const NoticeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M11.25 4.533A9.707 9.707 0 0 0 6 3a9.735 9.735 0 0 0-3.25.555.75.75 0 0 0-.5.707v14.25a.75.75 0 0 0 1 .707A9.707 9.707 0 0 0 6 21a9.735 9.735 0 0 0 3.25-.555.75.75 0 0 0 .5-.707V5.24a.75.75 0 0 0-1-.707Zm1.5 0A9.707 9.707 0 0 0 18 3a9.735 9.735 0 0 0-3.25.555.75.75 0 0 0-.5.707v14.25a.75.75 0 0 0 1 .707A9.707 9.707 0 0 0 18 21a9.735 9.735 0 0 0 3.25-.555.75.75 0 0 0 .5-.707V5.24a.75.75 0 0 0-1-.707A9.707 9.707 0 0 0 12.75 4.533Z" />
    </svg>
);

const RoutineIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M3.75 5.25A2.25 2.25 0 0 1 6 3h12a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 18 21H6a2.25 2.25 0 0 1-2.25-2.25V5.25ZM7.5 7.5a.75.75 0 0 0 0 1.5h9a.75.75 0 0 0 0-1.5h-9ZM6.75 12a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 0 1.5H7.5A.75.75 0 0 1 6.75 12Zm0 3.75a.75.75 0 0 1 .75-.75h8.25a.75.75 0 0 1 0 1.5H7.5a.75.75 0 0 1-.75-.75Z" />
    </svg>
);

const TeacherIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2a.75.75 0 0 1 .75.75v.518l3.42 2.121a.75.75 0 0 1 .33 1.025l-2.09 3.385a.75.75 0 0 1-1.09.243l-2.31-1.436A4.505 4.505 0 0 0 9 10.5c0 1.282.508 2.45 1.375 3.31l-2.43 2.43a.75.75 0 0 1-1.06 0l-3-3a.75.75 0 0 1 0-1.06l3.875-3.875a.75.75 0 0 1 1.06 0l2.313 2.313a.75.75 0 0 1 0 1.06l-1.148 1.148a2.988 2.988 0 0 1-.44-2.028c0-1.657 1.343-3 3-3s3 1.343 3 3c0 .598-.174 1.155-.473 1.636l2.09 3.385a.75.75 0 0 1-.243 1.09l-3.42 2.121v.518a.75.75 0 0 1-1.5 0v-.518l-3.42-2.121a.75.75 0 0 1-.33-1.025l2.09-3.385a.75.75 0 0 1 1.09-.243l2.31 1.436a4.505 4.505 0 0 0 2.125-1.14l2.43-2.43a.75.75 0 0 1 1.06 0l3 3a.75.75 0 0 1 0 1.06l-3.875 3.875a.75.75 0 0 1-1.06 0l-2.313-2.313a.75.75 0 0 1 0-1.06l1.148-1.148a2.988 2.988 0 0 1 .44 2.028c0 1.657-1.343 3-3 3s-3-1.343-3-3c0-.598.174 1.155.473-1.636l-2.09-3.385a.75.75 0 0 1 .243-1.09l3.42-2.121V2.75A.75.75 0 0 1 12 2Z"/>
    </svg>
);

const LogoutIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M7.5 3.75A1.5 1.5 0 0 0 6 5.25v13.5a1.5 1.5 0 0 0 1.5 1.5h6a1.5 1.5 0 0 0 1.5-1.5V15a.75.75 0 0 1 1.5 0v3.75a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3V5.25a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3V9A.75.75 0 0 1 15 9V5.25a1.5 1.5 0 0 0-1.5-1.5h-6Zm10.72 4.72a.75.75 0 0 1 1.06 0l3 3a.75.75 0 0 1 0 1.06l-3 3a.75.75 0 1 1-1.06-1.06l1.72-1.72H9a.75.75 0 0 1 0-1.5h10.94l-1.72-1.72a.75.75 0 0 1 0-1.06Z" clipRule="evenodd"/>
    </svg>
);

const navItems = [
  { to: '/', text: 'Dashboard', icon: HomeIcon },
  { to: '/students', text: 'Students', icon: StudentsIcon },
  { to: '/attendance', text: 'Attendance', icon: AttendanceIcon },
  { to: '/routine', text: 'Routine', icon: RoutineIcon },
  { to: '/fees', text: 'Fees', icon: FeesIcon },
  { to: '/notices', text: 'Notices', icon: NoticeIcon },
  { to: '/teachers', text: 'Teachers', icon: TeacherIcon },
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen, onLogout }) => {
  const baseClasses = 'flex items-center px-4 py-3 text-gray-200 rounded-lg transition-colors duration-200';
  const hoverClasses = 'hover:bg-primary-dark hover:text-white';
  const activeClasses = 'bg-primary text-white font-bold shadow-lg';
  const inactiveClasses = 'text-gray-300';

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `${baseClasses} ${hoverClasses} ${isActive ? activeClasses : inactiveClasses}`;

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-center h-20 border-b border-gray-700">
        <h1 className="text-3xl font-bold text-white">Apex</h1>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <NavLink key={item.text} to={item.to} className={navLinkClass} onClick={() => setIsOpen(false)}>
            <item.icon className="h-6 w-6 mr-3" />
            <span>{item.text}</span>
          </NavLink>
        ))}
      </nav>
      <div className="px-4 py-4 border-t border-gray-700">
        <button
          onClick={onLogout}
          className={`${baseClasses} ${hoverClasses} w-full text-gray-300`}
        >
          <LogoutIcon className="h-6 w-6 mr-3" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 z-30 bg-black bg-opacity-50 transition-opacity lg:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      ></div>
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-dark shadow-xl z-40 transform transition-transform lg:hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block lg:w-64 lg:flex-shrink-0 bg-dark">
        {sidebarContent}
      </div>
    </>
  );
};

export default Sidebar;