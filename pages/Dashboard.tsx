
import React, { useMemo } from 'react';
// Update the import path if necessary, or create the DataContext file at the specified location.
import { useData } from '../contexts/DataContext';
import Card from '../ui/card.tsx';
// Import FeeStatus from the shared types file
import { FeeStatus } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useRef, useEffect, useState } from 'react';

export function useFadeIn(delay: number = 0): [React.RefObject<HTMLDivElement>, string] {
  const ref = useRef<HTMLDivElement>(null);
  const [animationClass, setAnimationClass] = useState('opacity-0 translate-y-4');

  useEffect(() => {
    const timeout = setTimeout(() => {
      setAnimationClass('opacity-100 translate-y-0 transition duration-700');
    }, delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  return [ref as React.RefObject<HTMLDivElement>, animationClass];
}
const Dashboard: React.FC = () => {
  const { students, teachers, notices } = useData();
  const [ref1, animationClass1] = useFadeIn(0);
  const [ref2, animationClass2] = useFadeIn(100);
  const [ref3, animationClass3] = useFadeIn(200);
  const [ref4, animationClass4] = useFadeIn(300);

  const summaryData = [
    { title: 'Total Students', value: students.length, icon: '🎓', color: 'text-blue-500', bg: 'bg-blue-100' },
    { title: 'Total Teachers', value: teachers.length, icon: '👩‍🏫', color: 'text-green-500', bg: 'bg-green-100' },
    { title: 'Unpaid Fees', value: students.filter(s => s.fees === FeeStatus.UNPAID).length, icon: '💰', color: 'text-red-500', bg: 'bg-red-100' },
    { title: 'Active Notices', value: notices.length, icon: '📢', color: 'text-yellow-500', bg: 'bg-yellow-100' },
  ];

  const feeData = useMemo(() => {
    const paid = students.filter(s => s.fees === FeeStatus.PAID).length;
    const unpaid = students.filter(s => s.fees === FeeStatus.UNPAID).length;
    return [{ name: 'Fee Status', Paid: paid, Unpaid: unpaid }];
  }, [students]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-dark">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back, Admin!</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryData.map((item, index) => (
           <div key={item.title} ref={index === 0 ? ref1 : index === 1 ? ref2 : index === 2 ? ref3 : ref4} className={index === 0 ? animationClass1 : index === 1 ? animationClass2 : index === 2 ? animationClass3 : animationClass4}>
                <Card>
                    <div className="p-5 flex items-center space-x-4">
                        <div className={`p-3 rounded-full ${item.bg} ${item.color}`}>
                            <span className="text-2xl">{item.icon}</span>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-dark">{item.value}</p>
                            <p className="text-sm font-medium text-gray-500">{item.title}</p>
                        </div>
                    </div>
                </Card>
           </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className={`lg:col-span-3 ${animationClass1}`}>
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4 text-dark">Monthly Fee Status</h2>
              <div style={{ width: '100%', height: 300 }}>
                  <ResponsiveContainer>
                      <BarChart data={feeData} layout="vertical" margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                          <XAxis type="number" hide />
                          <YAxis type="category" dataKey="name" hide />
                          <Tooltip cursor={{fill: 'rgba(79, 70, 229, 0.1)'}} contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc', borderRadius: '8px' }}/>
                          <Legend />
                          <Bar dataKey="Paid" stackId="a" fill="#10b981" radius={[0, 10, 10, 0]} name="Paid Fees" />
                          <Bar dataKey="Unpaid" stackId="a" fill="#ef4444" radius={[0, 10, 10, 0]} name="Unpaid Fees"/>
                      </BarChart>
                  </ResponsiveContainer>
              </div>
            </Card>
        </div>
        <div className={`lg:col-span-2 ${animationClass2}`}>
            <Card className="p-6 h-full">
                <h2 className="text-xl font-semibold mb-4 text-dark">Recent Notices</h2>
                <ul className="space-y-4">
                  {notices.slice(0, 3).map(notice => (
                    <li key={notice.id} className="border-l-4 border-primary pl-4 hover:bg-gray-50 -ml-4 -mr-6 px-4 py-2 rounded-r-lg transition">
                      <h3 className="font-semibold text-md text-primary">{notice.title}</h3>
                      <p className="text-sm text-gray-500">{notice.date}</p>
                    </li>
                  ))}
                </ul>
            </Card>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;