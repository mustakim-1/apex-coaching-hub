
import { Student, Teacher, Notice, AttendanceStatus, FeeStatus, PerformanceRecord, AttendanceRecord, ClassRoutine, Day } from './types.ts';

// Helper functions to generate realistic mock data
const generatePerformanceData = (): PerformanceRecord[] => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  let lastScore = Math.floor(Math.random() * 26) + 60; // Start score between 60-85
  return months.map(month => {
    lastScore += Math.floor(Math.random() * 11) - 4; // Fluctuate score by -4 to +6
    if (lastScore > 100) lastScore = 100;
    if (lastScore < 40) lastScore = 40;
    return {
      month,
      score: lastScore,
    };
  });
};

const generateAttendanceData = (): AttendanceRecord => {
  const present = Math.floor(Math.random() * 11) + 18; // 18-28 days present in a 30-day month
  return {
    present,
    absent: 30 - present,
  };
};

export const MOCK_STUDENTS: Student[] = [
  { id: 1, name: 'Aarav Sharma', roll: 101, class: 10, photoUrl: 'https://picsum.photos/seed/student1/200/200', guardian: { name: 'Rohan Sharma', phone: '9876543210' }, attendance: AttendanceStatus.PRESENT, fees: FeeStatus.PAID, performanceHistory: generatePerformanceData(), attendanceHistory: generateAttendanceData() },
  { id: 2, name: 'Vivaan Singh', roll: 102, class: 10, photoUrl: 'https://picsum.photos/seed/student2/200/200', guardian: { name: 'Manish Singh', phone: '9876543211' }, attendance: AttendanceStatus.PRESENT, fees: FeeStatus.UNPAID, performanceHistory: generatePerformanceData(), attendanceHistory: generateAttendanceData() },
  { id: 3, name: 'Aditya Kumar', roll: 103, class: 10, photoUrl: 'https://picsum.photos/seed/student3/200/200', guardian: { name: 'Suresh Kumar', phone: '9876543212' }, attendance: AttendanceStatus.ABSENT, fees: FeeStatus.PAID, performanceHistory: generatePerformanceData(), attendanceHistory: generateAttendanceData() },
  { id: 4, name: 'Aisha Gupta', roll: 201, class: 9, photoUrl: 'https://picsum.photos/seed/student4/200/200', guardian: { name: 'Priya Gupta', phone: '9876543213' }, attendance: AttendanceStatus.PRESENT, fees: FeeStatus.PAID, performanceHistory: generatePerformanceData(), attendanceHistory: generateAttendanceData() },
  { id: 5, name: 'Ishaan Patel', roll: 202, class: 9, photoUrl: 'https://picsum.photos/seed/student5/200/200', guardian: { name: 'Anil Patel', phone: '9876543214' }, attendance: AttendanceStatus.PRESENT, fees: FeeStatus.UNPAID, performanceHistory: generatePerformanceData(), attendanceHistory: generateAttendanceData() },
  { id: 6, name: 'Diya Verma', roll: 203, class: 9, photoUrl: 'https://picsum.photos/seed/student6/200/200', guardian: { name: 'Sunita Verma', phone: '9876543215' }, attendance: AttendanceStatus.PRESENT, fees: FeeStatus.PAID, performanceHistory: generatePerformanceData(), attendanceHistory: generateAttendanceData() },
  { id: 7, name: 'Kabir Reddy', roll: 301, class: 8, photoUrl: 'https://picsum.photos/seed/student7/200/200', guardian: { name: 'Vijay Reddy', phone: '9876543216' }, attendance: AttendanceStatus.ABSENT, fees: FeeStatus.PAID, performanceHistory: generatePerformanceData(), attendanceHistory: generateAttendanceData() },
  { id: 8, name: 'Myra Das', roll: 302, class: 8, photoUrl: 'https://picsum.photos/seed/student8/200/200', guardian: { name: 'Deepa Das', phone: '9876543217' }, attendance: AttendanceStatus.PRESENT, fees: FeeStatus.UNPAID, performanceHistory: generatePerformanceData(), attendanceHistory: generateAttendanceData() },
  { id: 9, name: 'Anika Desai', roll: 401, class: 7, photoUrl: 'https://picsum.photos/seed/student9/200/200', guardian: { name: 'Jatin Desai', phone: '9876543218' }, attendance: AttendanceStatus.PRESENT, fees: FeeStatus.PAID, performanceHistory: generatePerformanceData(), attendanceHistory: generateAttendanceData() },
  { id: 10, name: 'Reyansh Joshi', roll: 402, class: 7, photoUrl: 'https://picsum.photos/seed/student10/200/200', guardian: { name: 'Heena Joshi', phone: '9876543219' }, attendance: AttendanceStatus.PRESENT, fees: FeeStatus.PAID, performanceHistory: generatePerformanceData(), attendanceHistory: generateAttendanceData() },
  { id: 11, name: 'Kiara Malhotra', roll: 104, class: 10, photoUrl: 'https://picsum.photos/seed/student11/200/200', guardian: { name: 'Sanjay Malhotra', phone: '9876543220' }, attendance: AttendanceStatus.PRESENT, fees: FeeStatus.PAID, performanceHistory: generatePerformanceData(), attendanceHistory: generateAttendanceData() },
  { id: 12, name: 'Arjun Nair', roll: 204, class: 9, photoUrl: 'https://picsum.photos/seed/student12/200/200', guardian: { name: 'Rekha Nair', phone: '9876543221' }, attendance: AttendanceStatus.ABSENT, fees: FeeStatus.UNPAID, performanceHistory: generatePerformanceData(), attendanceHistory: generateAttendanceData() },
];

export const MOCK_TEACHERS: Teacher[] = [
  { id: 1, name: 'Dr. Priya Sharma', subjects: ['Physics', 'Chemistry'], contact: 'priya.sharma@email.com', photoUrl: 'https://picsum.photos/seed/teacher1/200/200' },
  { id: 2, name: 'Mr. Sameer Khan', subjects: ['Mathematics', 'Computer Science'], contact: 'sameer.khan@email.com', photoUrl: 'https://picsum.photos/seed/teacher2/200/200' },
  { id: 3, name: 'Ms. Anjali Mehta', subjects: ['Biology', 'Environmental Science'], contact: 'anjali.mehta@email.com', photoUrl: 'https://picsum.photos/seed/teacher3/200/200' },
  { id: 4, name: 'Mr. Vikram Rathore', subjects: ['History', 'Civics'], contact: 'vikram.rathore@email.com', photoUrl: 'https://picsum.photos/seed/teacher4/200/200' },
];

export const MOCK_NOTICES: Notice[] = [
  { id: 1, title: 'Unit Test Schedule - Term 2', content: 'The schedule for the upcoming unit tests has been posted. Please check the main notice board near the office.', date: '2024-07-15' },
  { id: 2, title: 'Holiday Announcement: Summer Break', content: 'The center will be closed for summer break from August 1st to August 15th. Classes will resume on August 16th.', date: '2024-07-10' },
  { id: 3, title: 'Fee Payment Reminder', content: 'All students are reminded to clear their monthly fees by the 25th of this month to avoid late charges.', date: '2024-07-05' },
];

// --- Mock Routines ---
const DAYS: Day[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const SUBJECTS_BY_CLASS: Record<number, string[]> = {
  7: ['Mathematics', 'Science', 'English', 'Social Studies', 'Hindi'],
  8: ['Mathematics', 'Science', 'English', 'Geography', 'Hindi'],
  9: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'],
  10: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'],
};

function makeScheduleForClass(classNum: number): ClassRoutine {
  const subjects = SUBJECTS_BY_CLASS[classNum] ?? ['Mathematics', 'English', 'Science'];
  let entryId = 1;
  const schedule = DAYS.map((day, dayIndex) => {
    // 5 periods per day, 45 min each with 10 min break
    const entries = new Array(5).fill(null).map((_, i) => {
      const startHour = 8 + i; // 8:00, 9:00, ...
      const startTime = `${String(startHour).padStart(2, '0')}:00`;
      const endTime = `${String(startHour)}:45`;
      const subject = subjects[(i + dayIndex) % subjects.length];
      return {
        id: entryId++,
        subject,
        startTime,
        endTime,
      };
    });
    return { day, entries };
  });
  return { class: classNum, schedule };
}

export const MOCK_ROUTINES: ClassRoutine[] = [7, 8, 9, 10].map(makeScheduleForClass);