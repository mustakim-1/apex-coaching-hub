
import React from 'react';
import { useData } from '../contexts/DataContext';
import Card from '../ui/card.tsx';  // Adjust the import path based on your project structure
import { useFadeIn } from '../hooks/useAnimation';

const TeacherCard: React.FC<{ teacher: import('../types').Teacher, delay: number }> = ({ teacher, delay }) => {
    const [ref, animationClass] = useFadeIn(delay);

    return (
        <div ref={ref} className={animationClass}>
            <Card className="text-center">
                <div className="p-6">
                    <img
                        className="w-32 h-32 mx-auto rounded-full shadow-lg border-4 border-primary-light"
                        src={teacher.photoUrl}
                        alt={teacher.name}
                    />
                    <h3 className="mt-4 text-xl font-bold text-dark">{teacher.name}</h3>
                    <p className="mt-1 text-primary font-semibold">{teacher.subjects.join(', ')}</p>
                    <p className="mt-2 text-sm text-gray-500">{teacher.contact}</p>
                </div>
            </Card>
        </div>
    );
};

const Teachers: React.FC = () => {
    const { teachers } = useData();

    return (
        <div className="animate-fade-in">
            <h1 className="text-3xl font-bold mb-6 text-dark">Teacher Information</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {teachers.map((teacher, index) => (
                    <TeacherCard key={teacher.id} teacher={teacher} delay={index * 100} />
                ))}
            </div>
        </div>
    );
};

export default Teachers;