import React, { useState } from 'react';
import { useMockData } from '../context/MockDataContext';
import { Plus, Search, Edit2, Trash2 } from 'lucide-react';

export default function AdminStudents() {
  const { students, classes, sections } = useMockData();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.admissionNumber.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Student Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage admissions, details, and transfers</p>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-indigo-700 transition flex items-center">
          <Plus size={16} className="mr-2" /> Add Student
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center bg-white border border-slate-200 rounded-lg px-3 py-1.5 w-80">
            <Search size={16} className="text-slate-400 mr-2" />
            <input 
              type="text" 
              placeholder="Search by name, adm no..." 
              className="bg-transparent border-none outline-none text-sm w-full text-slate-700"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex space-x-2">
            <select className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg px-3 py-1.5 outline-none font-medium">
              <option value="">All Classes</option>
              {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="px-6 py-3">Student</th>
                <th className="px-6 py-3">Adm No.</th>
                <th className="px-6 py-3">Class & Section</th>
                <th className="px-6 py-3">Gender</th>
                <th className="px-6 py-3">DOB</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredStudents.map(student => {
                const sClass = classes.find(c => c.id === student.classId);
                const sSec = sections.find(s => s.id === student.sectionId);
                return (
                  <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-3">
                      <div className="flex items-center space-x-3">
                        <img src={student.avatar} alt={student.name} className="w-8 h-8 rounded-full bg-slate-100 object-cover" />
                        <span className="font-semibold text-slate-900">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 font-medium text-slate-500">{student.admissionNumber}</td>
                    <td className="px-6 py-3 font-medium">Class {sClass?.name} - {sSec?.name}</td>
                    <td className="px-6 py-3">{student.gender}</td>
                    <td className="px-6 py-3 text-slate-500">{new Date(student.dob).toLocaleDateString()}</td>
                    <td className="px-6 py-3 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button className="p-1.5 text-indigo-500 hover:bg-indigo-50 rounded bg-white border border-indigo-100 transition-colors shadow-sm"><Edit2 size={14}/></button>
                        <button className="p-1.5 text-red-500 hover:bg-red-50 rounded bg-white border border-red-100 transition-colors shadow-sm"><Trash2 size={14}/></button>
                      </div>
                    </td>
                  </tr>
                )
              })}
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-400">No students found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-50 bg-slate-50/50 text-xs font-semibold text-slate-500 flex justify-between items-center">
          <span>Showing {filteredStudents.length} entries</span>
          <div className="flex space-x-1">
            <button className="px-2 py-1 bg-white border border-slate-200 rounded text-slate-400 disabled:opacity-50">Prev</button>
            <button className="px-2 py-1 bg-indigo-600 text-white rounded">1</button>
            <button className="px-2 py-1 bg-white border border-slate-200 rounded text-slate-400 disabled:opacity-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
