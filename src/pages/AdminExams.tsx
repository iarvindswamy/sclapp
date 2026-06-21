import React, { useState } from 'react';
import { useMockData } from '../context/MockDataContext';

export default function AdminExams() {
  const { exams } = useMockData();
  const [isAdding, setIsAdding] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Exam Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage examination schedules and results</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-indigo-700 transition"
        >
          {isAdding ? 'Cancel' : 'Add Exam'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Exams List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
            <div className="p-4 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
              <h3 className="font-bold text-slate-800">Scheduled Exams</h3>
            </div>
            <div className="overflow-x-auto p-4">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="text-slate-400 font-bold uppercase text-[10px] tracking-wider border-b border-slate-100">
                  <tr>
                    <th className="pb-3 px-2">Exam Name</th>
                    <th className="pb-3 px-2">Duration</th>
                    <th className="pb-3 px-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700 divide-y divide-slate-100">
                  {exams.map(exam => (
                    <tr key={exam.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3 px-2 font-semibold text-slate-900">{exam.name}</td>
                      <td className="py-3 px-2 text-slate-500 text-xs">
                        {new Date(exam.startDate).toLocaleDateString()} - {new Date(exam.endDate).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-2 text-right">
                        <button className="text-indigo-600 text-xs font-bold hover:underline">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Add Exam Form */}
        {isAdding && (
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 animate-in slide-in-from-right-8 duration-300">
               <h3 className="font-bold text-slate-900 mb-4">Create New Exam</h3>
               <form className="space-y-4">
                 <div>
                   <label className="block text-xs font-bold text-slate-600 mb-1">Exam Name *</label>
                   <input type="text" placeholder="e.g. FA1 (Formative Assessment 1)" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-indigo-500" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="block text-xs font-bold text-slate-600 mb-1">Start Date *</label>
                     <input type="date" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-indigo-500" />
                   </div>
                   <div>
                     <label className="block text-xs font-bold text-slate-600 mb-1">End Date *</label>
                     <input type="date" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-indigo-500" />
                   </div>
                 </div>
                 <div>
                   <label className="block text-xs font-bold text-slate-600 mb-1">Applicable Classes</label>
                   <select multiple className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-indigo-500 h-24">
                      <option>Class 1</option>
                      <option>Class 2</option>
                      <option>Class 5</option>
                      <option>Class 6</option>
                   </select>
                 </div>
                 <button type="button" className="w-full bg-indigo-600 text-white py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-indigo-700 transition mt-2">
                   Save Exam
                 </button>
               </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
