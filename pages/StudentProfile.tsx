
import React, { useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { Student, AttendanceStatus, FeeStatus } from '../types';
// Update the import path if Card is located elsewhere, e.g. '../components/ui/Card'
// Update the import path below to the correct location of Card.tsx
// Update the import path below to the correct location of Card.tsx
// Update the import path below to the correct location of Card.tsx
import Card from '../ui/card.tsx';  // Adjust the import path based on your project structure
// If your Card component is located at 'src/components/Card.tsx', update the path accordingly.
import { useFadeIn } from '../hooks/useAnimation';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';

const InfoPill: React.FC<{ label: string, value: string | number, className?: string }> = ({ label, value, className }) => (
    <div className={`bg-gray-100 p-3 rounded-lg ${className}`}>
        <p className="text-xs text-gray-500 font-medium">{label}</p>
        <p className="text-md font-semibold text-dark">{value}</p>
    </div>
);


const StudentProfile: React.FC<{ loggedInStudent?: Student }> = ({ loggedInStudent }) => {
  const { studentId } = useParams<{ studentId: string }>();
  const { getStudentById } = useData();
  const [ref, animationClass] = useFadeIn();

  const id = Number(studentId);
  const student = getStudentById(id);

  if (loggedInStudent && loggedInStudent.id !== id) {
    return <Navigate to={`/students/${loggedInStudent.id}`} />;
  }
  
  if (!student) {
    return <div className="text-center p-8">Student not found.</div>;
  }
  
  const attendanceData = useMemo(() => [
      { name: 'Present', value: student.attendanceHistory.present },
      { name: 'Absent', value: student.attendanceHistory.absent },
  ], [student.attendanceHistory]);

  const COLORS = ['#10b981', '#ef4444'];


  return (
    <div ref={ref} className={`space-y-8 ${animationClass}`}>
      {/* Profile Header */}
      <Card className="!bg-gradient-to-r from-primary to-indigo-700 text-white overflow-visible">
        <div className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-center md:space-x-8">
            <img 
                src={student.photoUrl} 
                alt={student.name} 
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg -mt-16 md:-mt-0"
            />
            <div className="text-center md:text-left mt-4 md:mt-0">
                <h1 className="text-4xl font-bold">{student.name}</h1>
                <p className="text-indigo-200 text-lg font-medium">Class {student.class} | Roll No: {student.roll}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Details */}
        <div className="lg:col-span-1 space-y-8">
            <Card>
                <div className="p-6">
                    <h2 className="text-xl font-bold text-dark mb-4">Personal Details</h2>
                    <div className="space-y-3">
                       <InfoPill label="Fee Status" value={student.fees} className={student.fees === FeeStatus.PAID ? '!bg-green-100' : '!bg-red-100'} />
                       <InfoPill label="Today's Attendance" value={student.attendance} className={student.attendance === AttendanceStatus.PRESENT ? '!bg-blue-100' : '!bg-yellow-100'} />
                    </div>
                </div>
            </Card>
            <Card>
                <div className="p-6">
                    <h2 className="text-xl font-bold text-dark mb-4">Guardian Information</h2>
                    <div className="space-y-3">
                        <InfoPill label="Guardian Name" value={student.guardian.name} />
                        <InfoPill label="Guardian Phone" value={student.guardian.phone} />
                    </div>
                </div>
            </Card>
        </div>

        {/* Right Column: Charts */}
        <div className="lg:col-span-2 space-y-8">
            <Card>
                <div className="p-6">
                    <h2 className="text-xl font-bold text-dark mb-4">Performance Snapshot (Last 6 Months)</h2>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <LineChart data={student.performanceHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={2} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </Card>
            <Card>
                <div className="p-6">
                    <h2 className="text-xl font-bold text-dark mb-4">Attendance Summary (Last 30 Days)</h2>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                             <PieChart>
                                <Pie data={attendanceData} cx="50%" cy="50%" labelLine={false} outerRadius={100} fill="#8884d8" dataKey="value" label={({ name, percent }) => percent !== undefined ? `${name} ${(percent * 100).toFixed(0)}%` : name}>
                                    {attendanceData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;