import React, { useState } from 'react';
import { useMockData } from '../context/MockDataContext';

export default function TeacherMarks() {
  const { classes, students, exams } = useMockData();
  const [selectedClass, setSelectedClass] = useState('c5');
  const [selectedExam, setSelectedExam] = useState('e1');

  const classStudents = students.filter(s => s.classId === selectedClass);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Marks Entry</h1>
          <p className="text-sm text-slate-500 mt-1">Enter marks for internal and final assessments</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-50 bg-slate-50/50 grid grid-cols-1 md:grid-cols-4 gap-4">
           <div>
             <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Class</label>
             <select 
               className="w-full bg-white border border-slate-200 text-slate-700 text-sm rounded-lg px-3 py-2 outline-none font-medium focus:border-indigo-500"
               value={selectedClass}
               onChange={(e) => setSelectedClass(e.target.value)}
             >
               {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
             </select>
           </div>
           <div>
             <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Section</label>
             <select className="w-full bg-white border border-slate-200 text-slate-700 text-sm rounded-lg px-3 py-2 outline-none font-medium focus:border-indigo-500">
               <option>A</option>
               <option>B</option>
             </select>
           </div>
           <div>
             <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Exam</label>
             <select 
               className="w-full bg-white border border-slate-200 text-slate-700 text-sm rounded-lg px-3 py-2 outline-none font-medium focus:border-indigo-500"
               value={selectedExam}
               onChange={(e) => setSelectedExam(e.target.value)}
             >
               {exams.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
             </select>
           </div>
           <div>
             <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Subject</label>
             <select className="w-full bg-white border border-slate-200 text-slate-700 text-sm rounded-lg px-3 py-2 outline-none font-medium focus:border-indigo-500">
               <option>Mathematics</option>
               <option>Science</option>
             </select>
           </div>
        </div>

        <div className="p-0 overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
             <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] tracking-wider border-b border-slate-100">
                <tr>
                   <th className="px-6 py-3 w-20 text-center">Roll No.</th>
                   <th className="px-6 py-3">Student Name</th>
                   <th className="px-6 py-3 text-center">Maximum Marks</th>
                   <th className="px-6 py-3 w-48">Marks Obtained</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-slate-50 text-slate-700">
                {classStudents.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                     <td className="px-6 py-4 text-center font-medium text-slate-500">{s.rollNumber}</td>
                     <td className="px-6 py-4 font-semibold text-slate-900">{s.name}</td>
                     <td className="px-6 py-4 text-center font-medium text-slate-500">100</td>
                     <td className="px-6 py-4">
                       <input 
                         type="number" 
                         max="100" 
                         min="0"
                         className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-indigo-500 font-bold text-center"
                         placeholder="—"
                       />
                     </td>
                  </tr>
                ))}
                {classStudents.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-slate-400">No students found matching criteria</td>
                  </tr>
                )}
             </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-slate-50 bg-slate-50/50 flex justify-end">
           <button className="bg-emerald-600 text-white px-8 py-2.5 rounded-lg text-sm font-bold shadow-sm hover:bg-emerald-700 transition">
             Save Marks
           </button>
        </div>
      </div>
    </div>
  );
}
