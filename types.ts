
export enum AttendanceStatus {
  PRESENT = 'Present',
  ABSENT = 'Absent',
}

export enum FeeStatus {
  PAID = 'Paid',
  UNPAID = 'Unpaid',
}

export interface PerformanceRecord {
    month: string;
    score: number;
}

export interface AttendanceRecord {
    present: number;
    absent: number;
}

export interface Student {
  id: number;
  name: string;
  roll: number;
  class: number;
  photoUrl: string;
  guardian: {
    name: string;
    phone: string;
  };
  attendance: AttendanceStatus;
  fees: FeeStatus;
  performanceHistory: PerformanceRecord[];
  attendanceHistory: AttendanceRecord;
}

export interface Teacher {
  id: number;
  name:string;
  subjects: string[];
  contact: string;
  photoUrl: string;
}

export interface Notice {
  id: number;
  title: string;
  content: string;
  date: string;
}

export enum RoutineType {
  DAILY = 'Daily',
  WEEKLY = 'Weekly',
}

export enum Priority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
}

export interface RoutineTask {
  id: number;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  priority: Priority;
  isCompleted: boolean;
  completedAt?: string;
}

export interface Routine {
  id: number;
  title: string;
  description: string;
  type: RoutineType;
  dayOfWeek?: string; // For weekly routines (Monday, Tuesday, etc.)
  date?: string; // For daily routines (YYYY-MM-DD)
  tasks: RoutineTask[];
  createdBy: number; // Student or Admin ID
  createdAt: string;
  isActive: boolean;
}