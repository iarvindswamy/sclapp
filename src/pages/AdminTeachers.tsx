import React from 'react';
import { useMockData } from '../context/MockDataContext';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function AdminTeachers() {
  const { teachers } = useMockData();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Teacher Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage teaching staff and assignments</p>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-indigo-700 transition flex items-center">
          <Plus size={16} className="mr-2" /> Add Teacher
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teachers.map(teacher => (
          <div key={teacher.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col">
            <div className="flex items-start justify-between mb-4">
               <div className="flex items-center space-x-3">
                 <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xl">
                   {teacher.name.charAt(0)}
                 </div>
                 <div>
                   <h3 className="font-bold text-slate-900">{teacher.name}</h3>
                   <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full inline-block mt-1">Active</span>
                 </div>
               </div>
               <div className="flex space-x-1">
                 <button className="p-1.5 text-slate-400 hover:text-indigo-600 transition-colors"><Edit2 size={16} /></button>
                 <button className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
               </div>
            </div>
            
            <div className="space-y-2 text-sm text-slate-600 mb-4 flex-1">
              <div className="flex justify-between border-b border-slate-50 pb-2">
                <span className="font-medium text-slate-400">Emp ID</span>
                <span className="font-semibold text-slate-800">{teacher.employeeId}</span>
              </div>
              <div className="flex justify-between border-b border-slate-50 pb-2">
                <span className="font-medium text-slate-400">Subject</span>
                <span className="font-semibold text-slate-800">{teacher.subject}</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="font-medium text-slate-400">Mobile</span>
                <span className="font-semibold text-slate-800">{teacher.mobile}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
