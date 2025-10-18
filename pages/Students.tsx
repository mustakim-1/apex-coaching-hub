
import React, { useState, useMemo } from 'react';
import { useData } from '../contexts/DataContext';
import Card from '../ui/card.tsx';  // Adjust the import path based on your project structure
import { useFadeIn } from '../hooks/useAnimation';
import { Link } from 'react-router-dom';

const StudentCard: React.FC<{ student: import('../types').Student, delay: number }> = ({ student, delay }) => {
    const [ref, animationClass] = useFadeIn(delay);

    return (
        <div ref={ref} className={animationClass}>
            <Link to={`/students/${student.id}`} className="block">
                <Card className="h-full">
                    <div className="p-6">
                        <div className="flex items-center space-x-4 mb-4">
                            <img className="w-16 h-16 rounded-full" src={student.photoUrl} alt={student.name} />
                            <div>
                                <h3 className="text-xl font-bold text-dark">{student.name}</h3>
                                <p className="text-primary font-semibold">Class {student.class}</p>
                            </div>
                        </div>
                        <div className="space-y-2 text-sm text-gray-600">
                            <p><strong>Roll No:</strong> {student.roll}</p>
                            <p><strong>Guardian:</strong> {student.guardian.name}</p>
                            <p><strong>Contact:</strong> {student.guardian.phone}</p>
                        </div>
                    </div>
                    <div className="bg-gray-50 px-6 py-3 flex justify-between items-center text-xs font-medium">
                        <span className={`px-2 py-1 rounded-full ${student.fees === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            Fee: {student.fees}
                        </span>
                        <span className={`px-2 py-1 rounded-full ${student.attendance === 'Present' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>
                            Today: {student.attendance}
                        </span>
                    </div>
                </Card>
            </Link>
        </div>
    );
};

const Students: React.FC = () => {
    const { students } = useData();
    const [selectedClass, setSelectedClass] = useState<number | 'all'>('all');

    const classes = useMemo<number[]>(() => {
        const uniqueClasses = [...new Set(students.map(s => s.class))];
        return uniqueClasses.sort((a, b) => b - a);
    }, [students]);

    const filteredStudents = useMemo(() => {
        if (selectedClass === 'all') {
            return students;
        }
        return students.filter(s => s.class === selectedClass);
    }, [students, selectedClass]);

    const FilterButton: React.FC<{ value: number | 'all', text: string }> = ({ value, text }) => (
        <button
            onClick={() => setSelectedClass(value)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200
            ${selectedClass === value 
                ? 'bg-primary text-white shadow-md' 
                : 'bg-white text-gray-700 hover:bg-primary-light hover:text-primary'
            }`}
        >
            {text}
        </button>
    );

    return (
        <div className="animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h1 className="text-3xl font-bold text-dark">Student Profiles</h1>
                <div className="flex flex-wrap gap-2 bg-gray-200 p-1.5 rounded-full">
                    <FilterButton value="all" text="All Classes" />
                    {classes.map(c => (
                        <FilterButton key={c} value={c as number} text={`Class ${c}`} />
                    ))}
                </div>
            </div>
            {filteredStudents.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredStudents.map((student, index) => (
                        <StudentCard key={student.id} student={student} delay={index * 100} />
                    ))}
                </div>
            ) : (
                <Card className="text-center py-16">
                    <p className="text-gray-500 text-lg font-medium">No students found for Class {selectedClass}.</p>
                </Card>
            )}
        </div>
    );
};

export default Students;