import React from 'react';
import { Calendar as CalendarIcon, BarChart } from 'lucide-react';

export default function StudentExams() {
  const exams = [
    { name: 'Halfyearly (TS CBSE)', date: '03 Nov 2025', status: 'COMPLETED', percentage: '99%', marks: '198/200', color: 'bg-emerald-50 text-emerald-600', borderColor: 'border-l-emerald-500' },
    { name: 'PT-2 (TS CBSE)', date: '16 Sep 2025', status: 'COMPLETED', percentage: '100%', marks: '99/100', color: 'bg-emerald-50 text-emerald-600', borderColor: 'border-l-emerald-500' },
    { name: 'PT-1 (TS CBSE)', date: '28 Jul 2025', status: 'COMPLETED', percentage: '87%', marks: '87/100', color: 'bg-emerald-50 text-emerald-600', borderColor: 'border-l-emerald-500' },
    { name: 'PT-3 (TS CBSE)', date: '20 Jul 2022', status: 'UPCOMING', percentage: null, marks: null, color: 'bg-orange-50 text-orange-600', borderColor: 'border-l-orange-400' },
  ];

  return (
    <div className="space-y-4 animate-in fade-in duration-500 pb-8">
      {exams.map((exam, i) => (
        <div key={i} className={`bg-white rounded-2xl p-4 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] border-l-4 ${exam.borderColor}`}>
          
          <div className="flex justify-between items-start mb-2">
             <div>
               <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider mb-2 inline-block ${exam.color}`}>
                 ● {exam.status}
               </span>
               <h3 className="font-bold text-gray-800">{exam.name}</h3>
               <div className="flex items-center text-gray-500 mt-1">
                 <CalendarIcon size={12} className="mr-1" />
                 <span className="text-xs">{exam.date}</span>
               </div>
             </div>
             
             {exam.percentage && (
               <div className="text-right">
                 <p className="text-xl font-bold text-emerald-600 leading-tight">{exam.percentage}</p>
                 <span className="text-[10px] font-medium bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full">{exam.marks}</span>
               </div>
             )}
          </div>

          <div className="flex gap-2 mt-4 pt-4 border-t border-gray-50">
             <button className="flex-1 flex items-center justify-center py-2 bg-[#f8f9fe] hover:bg-gray-100 text-indigo-600 rounded-xl text-xs font-semibold transition-colors">
               <CalendarIcon size={14} className="mr-2" /> Schedule
             </button>
             {exam.status === 'COMPLETED' ? (
                <button className="flex-1 flex items-center justify-center py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-semibold shadow-sm shadow-emerald-200 transition-colors">
                  <BarChart size={14} className="mr-2" /> Results
                </button>
             ) : (
                <div className="flex-1 flex items-center justify-center text-orange-400 bg-orange-50/50 rounded-xl">
                  {/* Empty space for upcoming */}
                </div>
             )}
          </div>

        </div>
      ))}
    </div>
  );
}
