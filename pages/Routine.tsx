import React, { useMemo, useState } from 'react';
import { useData } from '../contexts/DataContext';
import Card from '../ui/card.tsx';
import { DayRoutine } from '../types';

const timeToMinutes = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

const Routine: React.FC = () => {
  const { routines, students } = useData();

  const availableClasses = useMemo(() => {
    const classesFromRoutines = routines.map(r => r.class);
    const classesFromStudents = [...new Set(students.map(s => s.class))];
    const set = new Set([...classesFromRoutines, ...classesFromStudents]);
    return Array.from(set).sort((a, b) => a - b);
  }, [routines, students]);

  const [selectedClass, setSelectedClass] = useState<number>(availableClasses[0] ?? 10);

  const classRoutine = useMemo(() => routines.find(r => r.class === selectedClass), [routines, selectedClass]);

  const dayOrder = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'] as const;

  const sortedSchedule: DayRoutine[] | undefined = useMemo(() => {
    if (!classRoutine) return undefined;
    return [...classRoutine.schedule]
      .sort((a, b) => dayOrder.indexOf(a.day as any) - dayOrder.indexOf(b.day as any))
      .map(dr => ({
        ...dr,
        entries: [...dr.entries].sort((a,b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime))
      }));
  }, [classRoutine]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-dark">Class Routine</h1>
          <p className="text-gray-500">Timetable for each class</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600 font-medium">Class</label>
          <select
            value={selectedClass}
            onChange={e => setSelectedClass(parseInt(e.target.value))}
            className="px-3 py-2 border rounded-lg bg-white text-dark focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {availableClasses.map(c => (
              <option key={c} value={c}>Class {c}</option>
            ))}
          </select>
        </div>
      </div>

      {!classRoutine ? (
        <Card className="p-6">
          <p className="text-gray-600">No routine found for Class {selectedClass}.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {sortedSchedule!.map(day => (
            <Card key={day.day} className="overflow-hidden">
              <div className="p-4 border-b">
                <h2 className="text-xl font-semibold text-primary">{day.day}</h2>
              </div>
              <ul className="divide-y">
                {day.entries.map(entry => (
                  <li key={entry.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                    <div>
                      <p className="font-semibold text-dark">{entry.subject}</p>
                      {entry.teacherName && (
                        <p className="text-xs text-gray-500">{entry.teacherName}</p>
                      )}
                    </div>
                    <div className="text-sm font-medium text-gray-600">
                      {entry.startTime} - {entry.endTime}
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Routine;
