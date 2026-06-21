import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Student, Parent, Teacher, Class, Section, AttendanceRecord, Exam, Marks, Homework, Fee, EventRecord } from '../types';

interface MockDataState {
  currentUser: User | null;
  users: User[];
  students: Student[];
  parents: Parent[];
  teachers: Teacher[];
  classes: Class[];
  sections: Section[];
  attendance: AttendanceRecord[];
  exams: Exam[];
  marks: Marks[];
  fees: Fee[];
  homework: Homework[];
  events: EventRecord[];
  login: (mobile: string) => User | null;
  logout: () => void;
  // Specific Parent flow
  currentChildId: string | null;
  selectChild: (studentId: string) => void;
}

const mockClasses: Class[] = [
  { id: 'c1', name: 'Nursery', level: 0 },
  { id: 'c2', name: 'LKG', level: 1 },
  { id: 'c3', name: 'UKG', level: 2 },
  { id: 'c4', name: 'Class 1', level: 3 },
  { id: 'c5', name: 'Class 5', level: 7 },
  { id: 'c6', name: 'Class 6', level: 8 },
];

const mockSections: Section[] = [
  { id: 's1', classId: 'c5', name: 'A', teacherId: 't1' },
  { id: 's2', classId: 'c5', name: 'B', teacherId: 't2' },
  { id: 's3', classId: 'c6', name: 'A', teacherId: 't3' },
];

const mockStudents: Student[] = [
  { id: 'st1', role: 'STUDENT', name: 'Rahul Sharma', admissionNumber: '2025/5/001', classId: 'c5', sectionId: 's1', rollNumber: '1', parentId: 'p1', dob: '2015-06-15', gender: 'Male', bloodGroup: 'B+', avatar: 'https://i.pravatar.cc/150?u=st1' },
  { id: 'st2', role: 'STUDENT', name: 'Priya Sharma', admissionNumber: '2025/3/012', classId: 'c3', sectionId: 's2', rollNumber: '12', parentId: 'p1', dob: '2018-04-10', gender: 'Female', bloodGroup: 'O+', avatar: 'https://i.pravatar.cc/150?u=st2' },
  { id: 'st3', role: 'STUDENT', name: 'Kiran Sharma', admissionNumber: '2025/1/005', classId: 'c4', sectionId: 's1', rollNumber: '5', parentId: 'p1', dob: '2020-01-20', gender: 'Male', bloodGroup: 'A+', avatar: 'https://i.pravatar.cc/150?u=st3' },
  { id: 'st4', role: 'STUDENT', name: 'Arjun Gupta', admissionNumber: '2025/5/042', classId: 'c5', sectionId: 's1', rollNumber: '2', parentId: 'p2', dob: '2015-08-22', gender: 'Male', bloodGroup: 'O+', avatar: 'https://i.pravatar.cc/150?u=st4' },
];

const mockParents: Parent[] = [
  { id: 'p1', role: 'PARENT', name: 'Rajesh Sharma', mobile: '9876543210', students: ['st1', 'st2', 'st3'] },
  { id: 'p2', role: 'PARENT', name: 'Amit Gupta', mobile: '9876543211', students: ['st4'] },
];

const mockTeachers: Teacher[] = [
  { id: 't1', role: 'TEACHER', name: 'Neha Sharma', mobile: '9000000001', employeeId: 'EMP001', subject: 'Mathematics', classes: ['c5'] },
];

const mockAdmins: User[] = [
  { id: 'a1', role: 'ADMIN', name: 'Admin Manager', mobile: '1234567890' },
];

const mockHomework: Homework[] = [
  { id: 'h1', classId: 'c5', sectionId: 's1', subject: 'Telugu', title: 'L/W pg-60', description: 'L/W pg-60 (12) in HW (2t) from TB', date: '2025-11-27', dueDate: '2025-11-28', teacherId: 't1' },
  { id: 'h2', classId: 'c5', sectionId: 's1', subject: 'Maths', title: 'Prepare for CT', description: 'Prepare well for CT of Ch-1 on Monday', date: '2025-11-27', dueDate: '2025-11-30', teacherId: 't1' },
];

const mockExams: Exam[] = [
  { id: 'e1', name: 'FA1 (Formative Assessment 1)', startDate: '2025-07-10', endDate: '2025-07-15', classes: ['c5', 'c6'] },
  { id: 'e2', name: 'PT-1 (TS CBSE)', startDate: '2025-07-28', endDate: '2025-07-30', classes: ['c5'] },
  { id: 'e3', name: 'Halfyearly (TS CBSE)', startDate: '2025-11-03', endDate: '2025-11-10', classes: ['c5'] },
];

const mockMarks: Marks[] = [
  { id: 'm1', studentId: 'st1', examId: 'e1', subject: 'Mathematics', marksObtained: 95, maxMarks: 100 },
  { id: 'm2', studentId: 'st1', examId: 'e1', subject: 'Science', marksObtained: 92, maxMarks: 100 },
  { id: 'm3', studentId: 'st4', examId: 'e1', subject: 'Mathematics', marksObtained: 89, maxMarks: 100 },
  { id: 'm4', studentId: 'st4', examId: 'e1', subject: 'Science', marksObtained: 94, maxMarks: 100 },
  
  { id: 'm5', studentId: 'st1', examId: 'e3', subject: 'Total', marksObtained: 198, maxMarks: 200 },
];

const mockEvents: EventRecord[] = [
  { id: 'ev1', title: 'Inter Branch SEP Competition', date: '2025-11-28', type: 'Event' },
  { id: 'ev2', title: 'Mathematics EXAM', date: '2025-11-03', type: 'Exam' },
  { id: 'ev3', title: 'Diwali', date: '2025-10-20', type: 'Holiday' },
];

const mockFees: Fee[] = [
  { id: 'f1', studentId: 'st1', type: 'Tuition Fee - Term 1', amount: 5600, dueDate: '2025-06-15', status: 'Pending' },
];

const mockAttendance: AttendanceRecord[] = [
  // Generating some attendance for st1
];

export const MockDataContext = createContext<MockDataState | undefined>(undefined);

export function MockDataProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentChildId, setCurrentChildId] = useState<string | null>(null);

  const login = (mobile: string) => {
    let user: User | undefined = mockParents.find(p => p.mobile === mobile);
    if (!user) user = mockTeachers.find(t => t.mobile === mobile);
    if (!user) user = mockAdmins.find(a => a.mobile === mobile);

    if (user) {
      setCurrentUser(user);
      return user;
    }
    return null;
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentChildId(null);
  };

  const selectChild = (studentId: string) => {
    setCurrentChildId(studentId);
  };

  const value = {
    currentUser,
    users: [...mockAdmins, ...mockTeachers, ...mockParents, ...mockStudents],
    students: mockStudents,
    parents: mockParents,
    teachers: mockTeachers,
    classes: mockClasses,
    sections: mockSections,
    attendance: mockAttendance,
    exams: mockExams,
    marks: mockMarks,
    fees: mockFees,
    homework: mockHomework,
    events: mockEvents,
    login,
    logout,
    currentChildId,
    selectChild
  };

  return (
    <MockDataContext.Provider value={value}>
      {children}
    </MockDataContext.Provider>
  );
}

export function useMockData() {
  const context = useContext(MockDataContext);
  if (!context) throw new Error('useMockData must be used within MockDataProvider');
  return context;
}
