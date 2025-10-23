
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

// Routine feature types
export type Day =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday';

export interface RoutineEntry {
  id: number;
  subject: string;
  startTime: string; // HH:MM 24h
  endTime: string;   // HH:MM 24h
  teacherName?: string;
}

export interface DayRoutine {
  day: Day;
  entries: RoutineEntry[];
}

export interface ClassRoutine {
  class: number;
  schedule: DayRoutine[];
}