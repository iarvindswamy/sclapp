import React from 'react';
import { useMockData } from '../context/MockDataContext';

export default function AdminAcademic() {
  const { classes, sections } = useMockData();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Academic Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage classes, sections, and promotions</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Classes List */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col overflow-hidden">
           <div className="p-4 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
             <h3 className="font-bold text-slate-800">Classes & Sections</h3>
             <button className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition-colors">Add Class</button>
           </div>
           <div className="p-4 flex-1">
             <table className="w-full text-left text-sm">
               <thead className="text-slate-400 font-bold uppercase text-[10px] tracking-wider">
                 <tr>
                   <th className="pb-3 border-b border-slate-100">Class Name</th>
                   <th className="pb-3 border-b border-slate-100">Sections</th>
                   <th className="pb-3 border-b border-slate-100 text-right">Action</th>
                 </tr>
               </thead>
               <tbody className="text-slate-700 divide-y divide-slate-100">
                 {classes.map(c => {
                   const classSections = sections.filter(s => s.classId === c.id);
                   return (
                     <tr key={c.id}>
                       <td className="py-3 font-semibold text-slate-900">{c.name}</td>
                       <td className="py-3">
                         <div className="flex gap-1">
                           {classSections.map(s => (
                             <span key={s.id} className="bg-slate-100 px-2 py-0.5 rounded text-xs font-medium text-slate-600">{s.name}</span>
                           ))}
                         </div>
                       </td>
                       <td className="py-3 text-right">
                         <button className="text-indigo-600 text-xs font-bold hover:underline">Edit</button>
                       </td>
                     </tr>
                   )
                 })}
               </tbody>
             </table>
           </div>
        </div>

        {/* Promotion Module directly from Sleek ref */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-50 flex items-center justify-between">
            <div>
              <h4 className="font-bold text-slate-900">Academic Year Management</h4>
              <p className="text-xs text-slate-500">Batch Promotion & Year End</p>
            </div>
            <button className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-700 transition-colors">Promote Students →</button>
          </div>
          <div className="p-4 flex-1">
            <table className="w-full text-left text-sm">
              <thead className="text-slate-400 font-bold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="pb-3">Current Class</th>
                  <th className="pb-3">Target Class</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 divide-y divide-slate-50">
                <tr>
                  <td className="py-3 font-medium">UKG</td>
                  <td className="py-3">Class 1</td>
                  <td className="py-3"><span className="px-2 py-0.5 bg-amber-50 text-amber-600 rounded text-[10px] font-bold">READY</span></td>
                  <td className="py-3 text-right text-indigo-600 font-bold cursor-pointer hover:underline">Preview</td>
                </tr>
                <tr>
                  <td className="py-3 font-medium">Class 1</td>
                  <td className="py-3">Class 2</td>
                  <td className="py-3"><span className="px-2 py-0.5 bg-amber-50 text-amber-600 rounded text-[10px] font-bold">READY</span></td>
                  <td className="py-3 text-right text-indigo-600 font-bold cursor-pointer hover:underline">Preview</td>
                </tr>
                 <tr>
                  <td className="py-3 font-medium">Class 5</td>
                  <td className="py-3">Class 6</td>
                  <td className="py-3"><span className="px-2 py-0.5 bg-amber-50 text-amber-600 rounded text-[10px] font-bold">READY</span></td>
                  <td className="py-3 text-right text-indigo-600 font-bold cursor-pointer hover:underline">Preview</td>
                </tr>
                <tr>
                  <td className="py-3 font-medium">Class 10</td>
                  <td className="py-3">Graduated</td>
                  <td className="py-3"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[10px] font-bold">ARCHIVING</span></td>
                  <td className="py-3 text-right text-indigo-600 font-bold cursor-pointer hover:underline">Finalize</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
