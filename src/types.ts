export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'TEACHER' | 'PARENT' | 'STUDENT';

export interface User {
  id: string;
  name: string;
  role: Role;
  mobile?: string;
  email?: string;
  avatar?: string;
}

export interface Student extends User {
  role: 'STUDENT';
  admissionNumber: string;
  classId: string;
  sectionId: string;
  rollNumber: string;
  parentId: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
}

export interface Parent extends User {
  role: 'PARENT';
  students: string[]; // array of student ids
}

export interface Teacher extends User {
  role: 'TEACHER';
  employeeId: string;
  subject: string;
  classes: string[]; // classes they teach
}

export interface Class {
  id: string;
  name: string;      // e.g., '1st', 'BCA 1st Year'
  level: number;     // for promotion order
}

export interface Section {
  id: string;
  classId: string;
  name: string;      // e.g., 'A', 'B'
  teacherId?: string; // Class Teacher
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string; // YYYY-MM-DD
  status: 'Present' | 'Absent' | 'Late' | 'Half-day';
  markedBy: string; // teacher id
}

export interface Exam {
  id: string;
  name: string;     // FA1, SA1
  startDate: string;
  endDate: string;
  classes: string[]; // classes applicable
}

export interface Marks {
  id: string;
  studentId: string;
  examId: string;
  subject: string;
  marksObtained: number;
  maxMarks: number;
  grade?: string;
}

export interface Fee {
  id: string;
  studentId: string;
  type: string; // Tuition, Transport
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Pending';
}

export interface Homework {
  id: string;
  classId: string;
  sectionId: string;
  subject: string;
  title: string;
  description: string;
  date: string;
  dueDate: string;
  teacherId: string;
}

export interface EventRecord {
  id: string;
  title: string;
  date: string;
  type: 'Holiday' | 'Exam' | 'Event';
}

export interface AcademicYear {
  id: string;
  name: string; // "2025-26"
  isActive: boolean;
}
