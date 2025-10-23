
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Student, Teacher, Notice, AttendanceStatus, FeeStatus, ClassRoutine } from '../types.ts';
import { MOCK_STUDENTS, MOCK_TEACHERS, MOCK_NOTICES, MOCK_ROUTINES } from '../constants.ts';

interface DataContextType {
  students: Student[];
  teachers: Teacher[];
  notices: Notice[];
  routines: ClassRoutine[];
  getStudentById: (id: number) => Student | undefined;
  getStudentByRoll: (roll: number) => Student | undefined;
  getRoutineByClass: (classNum: number) => ClassRoutine | undefined;
  updateStudentAttendance: (studentId: number, status: AttendanceStatus) => void;
  updateStudentFeeStatus: (studentId: number, status: FeeStatus) => void;
  addNotice: (title: string, content: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [teachers] = useState<Teacher[]>(MOCK_TEACHERS);
  const [notices, setNotices] = useState<Notice[]>(MOCK_NOTICES);
  const [routines] = useState<ClassRoutine[]>(MOCK_ROUTINES);

  const getStudentById = (id: number) => students.find(s => s.id === id);
  
  const getStudentByRoll = (roll: number) => students.find(s => s.roll === roll);

  const getRoutineByClass = (classNum: number) => routines.find(r => r.class === classNum);

  const updateStudentAttendance = (studentId: number, status: AttendanceStatus) => {
    setStudents(prevStudents =>
      prevStudents.map(student =>
        student.id === studentId ? { ...student, attendance: status } : student
      )
    );
  };

  const updateStudentFeeStatus = (studentId: number, status: FeeStatus) => {
    setStudents(prevStudents =>
      prevStudents.map(student =>
        student.id === studentId ? { ...student, fees: status } : student
      )
    );
  };

  const addNotice = (title: string, content: string) => {
    const newNotice: Notice = {
      id: notices.length + 1,
      title,
      content,
      date: new Date().toISOString().split('T')[0],
    };
    setNotices(prevNotices => [newNotice, ...prevNotices]);
  };

  return (
    <DataContext.Provider value={{ students, teachers, notices, routines, getStudentById, getStudentByRoll, getRoutineByClass, updateStudentAttendance, updateStudentFeeStatus, addNotice }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};