import React, { useState } from 'react';
import { useMockData } from '../context/MockDataContext';

export default function TeacherDashboard() {
  const { currentUser, classes, sections, students } = useMockData();
  const [selectedClassId, setSelectedClassId] = useState('c5'); // Pre-select a class for demo

  // Demo attendance state
  const [attendance, setAttendance] = useState<Record<string, boolean>>({});

  const handleToggleAttendance = (studentId: string) => {
    setAttendance(prev => ({ ...prev, [studentId]: !prev[studentId] }));
  };

  const classStudents = students.filter(s => s.classId === selectedClassId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
       
       <div className="lg:col-span-2 space-y-6">
          {/* Quick Info */}
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-indigo-600 text-white rounded-2xl p-5 shadow-sm">
                <p className="text-indigo-200 text-xs font-bold uppercase tracking-wider mb-2">My Classes Today</p>
                <div className="flex justify-between items-end">
                   <h2 className="text-3xl font-bold">4</h2>
                   <span className="text-sm bg-indigo-500 px-3 py-1 rounded-full">168 Students</span>
                </div>
             </div>
             <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Classes Taught</p>
                <div className="flex justify-between items-end">
                   <h2 className="text-3xl font-bold text-slate-800">1</h2>
                   <span className="text-sm bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-medium">Class 5</span>
                </div>
             </div>
          </div>

          {/* Mark Attendance Module */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
             <div className="p-4 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
                <h3 className="font-bold text-slate-800">Mark Attendance</h3>
                <div className="flex space-x-2">
                   <select 
                     className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg px-2 py-1 outline-none font-medium"
                     value={selectedClassId}
                     onChange={(e) => setSelectedClassId(e.target.value)}
                   >
                     {classes.filter(c => currentUser?.role === 'TEACHER' && (currentUser as any).classes?.includes(c.id)).map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                     ))}
                   </select>
                   <select className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg px-2 py-1 outline-none font-medium">
                     <option>A</option>
                     <option>B</option>
                   </select>
                </div>
             </div>
             <div className="p-0 flex-1 overflow-x-auto">
               <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] tracking-wider border-b border-slate-100">
                     <tr>
                        <th className="px-4 py-3 w-16 text-center">Roll No.</th>
                        <th className="px-4 py-3">Student Name</th>
                        <th className="px-4 py-3 text-center">Action</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 text-slate-700">
                     {classStudents.map((s, idx) => {
                        const isPresent = attendance[s.id] !== false; // default true
                        return (
                          <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                             <td className="px-4 py-3 text-center font-medium text-slate-500">{s.rollNumber}</td>
                             <td className="px-4 py-3 font-semibold text-slate-900">{s.name}</td>
                             <td className="px-4 py-3 text-center">
                               <button 
                                 onClick={() => handleToggleAttendance(s.id)}
                                 className={`w-28 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-colors ${
                                    isPresent ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-red-100 text-red-700 border border-red-200'
                                 }`}
                               >
                                  {isPresent ? 'Present' : 'Absent'}
                               </button>
                             </td>
                          </tr>
                        )
                     })}
                  </tbody>
               </table>
             </div>
             <div className="p-4 border-t border-slate-50 bg-slate-50/50 text-right">
                <button className="bg-emerald-600 text-white px-6 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-emerald-700 transition">
                  Submit Attendance
                </button>
             </div>
          </div>
       </div>

       <div className="lg:col-span-1 space-y-6">
          {/* Timetable widget */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
             <h3 className="font-bold text-slate-800 mb-4">My Timetable (Today)</h3>
             <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                   <div className="flex items-center space-x-3">
                      <div className="bg-white border border-slate-200 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-slate-600 text-xs shadow-sm">1</div>
                      <div>
                         <p className="text-sm font-bold text-slate-800">Mathematics</p>
                         <p className="text-[10px] font-semibold text-slate-500 tracking-wide uppercase">Class 5 - A</p>
                      </div>
                   </div>
                   <span className="text-xs font-bold text-indigo-600">08:00 AM</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                   <div className="flex items-center space-x-3">
                      <div className="bg-white border border-slate-200 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-slate-600 text-xs shadow-sm">2</div>
                      <div>
                         <p className="text-sm font-bold text-slate-800">Mathematics</p>
                         <p className="text-[10px] font-semibold text-slate-500 tracking-wide uppercase">Class 5 - B</p>
                      </div>
                   </div>
                   <span className="text-xs font-bold text-indigo-600">08:45 AM</span>
                </div>
                 <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                   <div className="flex items-center space-x-3">
                      <div className="bg-white border border-slate-200 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-slate-600 text-xs shadow-sm">3</div>
                      <div>
                         <p className="text-sm font-bold text-slate-800">Mathematics</p>
                         <p className="text-[10px] font-semibold text-slate-500 tracking-wide uppercase">Class 6 - A</p>
                      </div>
                   </div>
                   <span className="text-xs font-bold text-indigo-600">09:30 AM</span>
                </div>
             </div>
          </div>
       </div>

    </div>
  );
}
