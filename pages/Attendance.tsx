
import React from 'react';
// Update the import path below to the correct location of your DataContext file
import { useData } from '../contexts/DataContext';
import Card from '../ui/card.tsx';
// Use shared AttendanceStatus from types to match DataContext
import { AttendanceStatus } from '../types';
// import { useFadeIn } from '../../hooks/useAnimation';

const Attendance: React.FC = () => {
  const { students, updateStudentAttendance } = useData();
  // const [ref, animationClass] = useFadeIn();
  const ref = React.useRef<HTMLDivElement>(null);
  const animationClass = '';

  return (
    <div ref={ref} className={animationClass}>
      <h1 className="text-3xl font-bold mb-6 text-dark">Attendance Management</h1>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Student Name</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {students.map((student, index) => (
                <tr key={student.id} className="hover:bg-gray-50 transition-colors duration-200 animate-slide-in-up" style={{ animationDelay: `${index * 50}ms`, opacity: 0, animationFillMode: 'forwards' }}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{student.name}</div>
                    <div className="text-sm text-gray-500">Roll: {student.roll}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.class}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      student.attendance === AttendanceStatus.PRESENT 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {student.attendance}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium space-x-2">
                    <button
                      onClick={() => updateStudentAttendance(student.id, AttendanceStatus.PRESENT)}
                      disabled={student.attendance === AttendanceStatus.PRESENT}
                      className="text-white bg-green-500 hover:bg-green-600 disabled:bg-green-300 disabled:cursor-not-allowed font-bold py-2 px-4 rounded-lg transition-transform duration-200 hover:scale-105"
                    >
                      Present
                    </button>
                    <button
                      onClick={() => updateStudentAttendance(student.id, AttendanceStatus.ABSENT)}
                      disabled={student.attendance === AttendanceStatus.ABSENT}
                      className="text-white bg-red-500 hover:bg-red-600 disabled:bg-red-300 disabled:cursor-not-allowed font-bold py-2 px-4 rounded-lg transition-transform duration-200 hover:scale-105"
                    >
                      Absent
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Attendance;