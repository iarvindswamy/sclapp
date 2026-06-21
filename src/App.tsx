import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MockDataProvider } from './context/MockDataContext';

// Layouts
import MobileAppLayout from './components/MobileAppLayout';
import AdminLayout from './components/AdminLayout';
import TeacherLayout from './components/TeacherLayout';

// Pages
import Login from './pages/Login';
import ParentSelectChild from './pages/ParentSelectChild';
import StudentDashboard from './pages/StudentDashboard';
import StudentExams from './pages/StudentExams';
import StudentAttendance from './pages/StudentAttendance';
import StudentHomework from './pages/StudentHomework';
import StudentFee from './pages/StudentFee';

import AdminDashboard from './pages/AdminDashboard';
import AdminStudents from './pages/AdminStudents';
import AdminTeachers from './pages/AdminTeachers';
import AdminAcademic from './pages/AdminAcademic';
import AdminExams from './pages/AdminExams';

import TeacherDashboard from './pages/TeacherDashboard';
import TeacherMarks from './pages/TeacherMarks';

function App() {
  return (
    <MockDataProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/parent/select-child" element={<ParentSelectChild />} />

          {/* Student/Parent Mobile UI */}
          <Route path="/student" element={<MobileAppLayout />}>
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="attendance" element={<StudentAttendance />} />
            <Route path="exams" element={<StudentExams />} />
            <Route path="homework" element={<StudentHomework />} />
            <Route path="fee" element={<StudentFee />} />
            {/* Fallbacks */}
            <Route path="messages" element={<div className="p-4 text-center text-gray-500">Messages Content</div>} />
          </Route>

          {/* Admin Web UI */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="students" element={<AdminStudents />} />
            <Route path="teachers" element={<AdminTeachers />} />
            <Route path="academic" element={<AdminAcademic />} />
            <Route path="exams" element={<AdminExams />} />
            <Route path="*" element={<div className="p-4">Under Construction</div>} />
          </Route>

          {/* Teacher UI */}
          <Route path="/teacher" element={<TeacherLayout />}>
             <Route path="dashboard" element={<TeacherDashboard />} />
             <Route path="attendance" element={<TeacherDashboard />} />
             <Route path="marks" element={<TeacherMarks />} />
             <Route path="*" element={<div className="p-4">Under Construction</div>} />
          </Route>
        </Routes>
      </Router>
    </MockDataProvider>
  );
}

export default App;

