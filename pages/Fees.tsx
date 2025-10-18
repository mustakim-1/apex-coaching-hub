
import React from 'react';
import { useData } from '../contexts/DataContext';
import Card from '../ui/card.tsx';  // Adjust the import path based on your project structure
// If your Card component is actually located at '../components/Card.tsx', update the path accordingly.
import { FeeStatus } from '../types';
import { useFadeIn } from '../hooks/useAnimation';

const Fees: React.FC = () => {
  const { students, updateStudentFeeStatus } = useData();
  const [ref, animationClass] = useFadeIn();

  return (
    <div ref={ref} className={animationClass}>
      <h1 className="text-3xl font-bold mb-6 text-dark">Monthly Fees Tracker</h1>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Student Name</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Fee Status</th>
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
                      student.fees === FeeStatus.PAID
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {student.fees}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium space-x-2">
                    <button
                      onClick={() => updateStudentFeeStatus(student.id, FeeStatus.PAID)}
                      disabled={student.fees === FeeStatus.PAID}
                      className="text-white bg-primary hover:bg-primary-dark disabled:bg-primary-light disabled:cursor-not-allowed font-bold py-2 px-4 rounded-lg transition-transform duration-200 hover:scale-105"
                    >
                      Mark as Paid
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

export default Fees;