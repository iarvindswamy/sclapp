import React from 'react';
import { useMockData } from '../context/MockDataContext';
import { Users, UserCheck, GraduationCap, FileText, IndianRupee } from 'lucide-react';

export default function AdminDashboard() {
  const { students, teachers, classes, sections, exams } = useMockData();

  const stats = [
    { label: 'Total Students', value: students.length, trend: '+45 this month', icon: Users, color: 'text-orange-500', bg: 'bg-orange-100' },
    { label: 'Total Teachers', value: teachers.length, trend: '+3 this month', icon: UserCheck, color: 'text-purple-500', bg: 'bg-purple-100' },
    { label: 'Total Classes', value: classes.length, trend: '+2 this month', icon: GraduationCap, color: 'text-blue-500', bg: 'bg-blue-100' },
    { label: 'Total Sections', value: sections.length, trend: '', icon: FileText, color: 'text-amber-500', bg: 'bg-amber-100' },
  ];

  const financialStats = [
    { label: "Today's Attendance", value: '92%', subtext: '+5% from yesterday', color: 'text-emerald-500' },
    { label: 'Fee Collection (Today)', value: '₹1,25,430', subtext: '+12% from yesterday', color: 'text-emerald-600' },
    { label: 'Pending Fees', value: '₹8,75,000', subtext: '243 Students', color: 'text-red-500' },
    { label: 'Exams Conducted', value: exams.length, subtext: 'This Month', color: 'text-indigo-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">1. ADMIN DASHBOARD</h1>
      </div>

      {/* Primary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
         {stats.map((stat, i) => (
           <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
              <div className="flex justify-between items-start">
                 <div className={`p-2 ${stat.bg} rounded-xl`}>
                   <stat.icon size={20} className={stat.color} />
                 </div>
                 {stat.trend && <span className={`text-xs font-bold ${stat.color}`}>{stat.trend}</span>}
              </div>
              <p className="text-slate-500 text-xs mt-2 uppercase tracking-wide font-bold">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
              <div className="mt-2 w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                 <div className={`${stat.bg.replace('100', '500').replace('bg-', 'bg-')} h-1 rounded-full`} style={{width: '75%'}}></div>
              </div>
           </div>
         ))}
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
         {financialStats.map((stat, i) => (
           <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
              <div className="flex justify-between items-start">
                 <p className="text-slate-500 text-xs uppercase tracking-wide font-bold">{stat.label}</p>
              </div>
              <h3 className={`text-2xl font-bold ${stat.color} mt-2`}>{stat.value}</h3>
              <p className="text-[10px] text-slate-400 mt-1 font-bold">{stat.subtext}</p>
           </div>
         ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
         {['Add Student', 'Add Teacher', 'Create Class', 'Create Exam', 'Send Circular', 'Collect Fee'].map((action, i) => (
           <div key={i} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center cursor-pointer hover:bg-indigo-50 transition-colors text-center">
              <p className="font-bold text-sm text-slate-700">{action}</p>
           </div>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm lg:col-span-1 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-50">
              <h4 className="font-bold text-slate-900">Recent Admissions</h4>
            </div>
            <div className="p-4 space-y-4 flex-1">
               {students.slice(0, 4).map(student => (
                 <div key={student.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                       <img src={student.avatar} alt={student.name} className="w-8 h-8 rounded-full" />
                       <div>
                         <p className="text-sm font-medium text-slate-800">{student.name}</p>
                         <p className="text-xs text-slate-500">{student.classId}</p>
                       </div>
                    </div>
                    <span className="text-xs text-slate-400">{student.dob}</span>
                 </div>
               ))}
            </div>
         </div>
         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm lg:col-span-2 p-6 flex items-center justify-center text-slate-400 bg-slate-50/50">
            [Chart Area Placeholder: Fee Collection Overview & Attendance]
         </div>
      </div>
    </div>
  );
}
