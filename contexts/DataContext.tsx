
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Student, Teacher, Notice, AttendanceStatus, FeeStatus, Routine, RoutineTask, Priority, RoutineType } from '../types.ts';
import { MOCK_STUDENTS, MOCK_TEACHERS, MOCK_NOTICES } from '../constants.ts';

interface DataContextType {
  students: Student[];
  teachers: Teacher[];
  notices: Notice[];
  routines: Routine[];
  getStudentById: (id: number) => Student | undefined;
  getStudentByRoll: (roll: number) => Student | undefined;
  updateStudentAttendance: (studentId: number, status: AttendanceStatus) => void;
  updateStudentFeeStatus: (studentId: number, status: FeeStatus) => void;
  addNotice: (title: string, content: string) => void;
  addRoutine: (routine: Omit<Routine, 'id' | 'createdAt'>) => void;
  updateRoutine: (routineId: number, updates: Partial<Routine>) => void;
  deleteRoutine: (routineId: number) => void;
  getRoutinesByUser: (userId: number) => Routine[];
  addTaskToRoutine: (routineId: number, task: Omit<RoutineTask, 'id'>) => void;
  updateTask: (routineId: number, taskId: number, updates: Partial<RoutineTask>) => void;
  deleteTask: (routineId: number, taskId: number) => void;
  toggleTaskCompletion: (routineId: number, taskId: number) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Mock routines data
const MOCK_ROUTINES: Routine[] = [
  {
    id: 1,
    title: "Morning Study Routine",
    description: "Daily morning study schedule",
    type: RoutineType.DAILY,
    date: new Date().toISOString().split('T')[0],
    tasks: [
      {
        id: 1,
        title: "Mathematics Practice",
        description: "Solve algebra problems",
        startTime: "06:00",
        endTime: "07:00",
        priority: Priority.HIGH,
        isCompleted: false,
      },
      {
        id: 2,
        title: "English Reading",
        description: "Read literature chapter",
        startTime: "07:00",
        endTime: "08:00",
        priority: Priority.MEDIUM,
        isCompleted: false,
      },
    ],
    createdBy: 1,
    createdAt: new Date().toISOString(),
    isActive: true,
  },
];

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [teachers] = useState<Teacher[]>(MOCK_TEACHERS);
  const [notices, setNotices] = useState<Notice[]>(MOCK_NOTICES);
  const [routines, setRoutines] = useState<Routine[]>(MOCK_ROUTINES);

  const getStudentById = (id: number) => students.find(s => s.id === id);
  
  const getStudentByRoll = (roll: number) => students.find(s => s.roll === roll);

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

  const addRoutine = (routine: Omit<Routine, 'id' | 'createdAt'>) => {
    const newRoutine: Routine = {
      ...routine,
      id: routines.length + 1,
      createdAt: new Date().toISOString(),
    };
    setRoutines(prevRoutines => [newRoutine, ...prevRoutines]);
  };

  const updateRoutine = (routineId: number, updates: Partial<Routine>) => {
    setRoutines(prevRoutines =>
      prevRoutines.map(routine =>
        routine.id === routineId ? { ...routine, ...updates } : routine
      )
    );
  };

  const deleteRoutine = (routineId: number) => {
    setRoutines(prevRoutines => prevRoutines.filter(routine => routine.id !== routineId));
  };

  const getRoutinesByUser = (userId: number) => {
    return routines.filter(routine => routine.createdBy === userId);
  };

  const addTaskToRoutine = (routineId: number, task: Omit<RoutineTask, 'id'>) => {
    setRoutines(prevRoutines =>
      prevRoutines.map(routine => {
        if (routine.id === routineId) {
          const newTask: RoutineTask = {
            ...task,
            id: routine.tasks.length + 1,
          };
          return { ...routine, tasks: [...routine.tasks, newTask] };
        }
        return routine;
      })
    );
  };

  const updateTask = (routineId: number, taskId: number, updates: Partial<RoutineTask>) => {
    setRoutines(prevRoutines =>
      prevRoutines.map(routine => {
        if (routine.id === routineId) {
          return {
            ...routine,
            tasks: routine.tasks.map(task =>
              task.id === taskId ? { ...task, ...updates } : task
            ),
          };
        }
        return routine;
      })
    );
  };

  const deleteTask = (routineId: number, taskId: number) => {
    setRoutines(prevRoutines =>
      prevRoutines.map(routine => {
        if (routine.id === routineId) {
          return {
            ...routine,
            tasks: routine.tasks.filter(task => task.id !== taskId),
          };
        }
        return routine;
      })
    );
  };

  const toggleTaskCompletion = (routineId: number, taskId: number) => {
    setRoutines(prevRoutines =>
      prevRoutines.map(routine => {
        if (routine.id === routineId) {
          return {
            ...routine,
            tasks: routine.tasks.map(task => {
              if (task.id === taskId) {
                return {
                  ...task,
                  isCompleted: !task.isCompleted,
                  completedAt: !task.isCompleted ? new Date().toISOString() : undefined,
                };
              }
              return task;
            }),
          };
        }
        return routine;
      })
    );
  };

  return (
    <DataContext.Provider value={{ 
      students, 
      teachers, 
      notices, 
      routines,
      getStudentById, 
      getStudentByRoll, 
      updateStudentAttendance, 
      updateStudentFeeStatus, 
      addNotice,
      addRoutine,
      updateRoutine,
      deleteRoutine,
      getRoutinesByUser,
      addTaskToRoutine,
      updateTask,
      deleteTask,
      toggleTaskCompletion,
    }}>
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