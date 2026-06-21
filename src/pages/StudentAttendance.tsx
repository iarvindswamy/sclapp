import React from 'react';
import { AlertCircle, CheckCircle2, ChevronRight, ThumbsUp, Star } from 'lucide-react';

export default function StudentAttendance() {
  const records = [
    { month: 'Sep-2025', percent: '62%', status: 'alert', total: 26, present: 16, absent: 10 },
    { month: 'Aug-2025', percent: '100%', status: 'star', total: 20, present: 20, absent: 0 },
    { month: 'Jul-2025', percent: '85%', status: 'good', total: 27, present: 23, absent: 4 },
    { month: 'Jun-2025', percent: '77%', status: 'good', total: 13, present: 10, absent: 3 },
  ];

  const getStatusColor = (status: string) => {
     if (status === 'alert') return 'bg-red-50 text-red-500 border-red-500';
     if (status === 'star') return 'bg-emerald-50 text-emerald-500 border-emerald-500';
     return 'bg-amber-50 text-amber-500 border-amber-400';
  };

  const getStatusIcon = (status: string) => {
     if (status === 'alert') return <AlertCircle size={16} fill="currentColor" className="text-white bg-red-500 rounded-full" />;
     if (status === 'star') return <Star size={16} fill="currentColor" className="text-white bg-emerald-500 rounded-full p-0.5" />;
     return <ThumbsUp size={16} fill="currentColor" className="text-white bg-amber-400 rounded-full p-0.5" />;
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-500 pb-8">
      {records.map((rec, i) => (
        <div key={i} className={`bg-white rounded-2xl p-4 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] border-l-4 ${rec.status === 'alert' ? 'border-l-red-500' : rec.status === 'star' ? 'border-l-emerald-500' : 'border-l-amber-400'}`}>
           <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-gray-800">{rec.month} <span className="text-xl ml-1">{rec.percent}</span></h3>
              {getStatusIcon(rec.status)}
           </div>

           <div className="flex gap-2">
              <div className="flex-1 bg-[#f8f9fe] rounded-xl py-2 flex flex-col items-center justify-center border border-gray-50">
                 <span className="text-lg font-bold text-gray-800">{rec.total}</span>
                 <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">TOTAL</span>
              </div>
              <div className="flex-1 bg-emerald-50/50 rounded-xl py-2 flex flex-col items-center justify-center relative border border-emerald-50">
                 <span className="text-lg font-bold text-emerald-600">{rec.present}</span>
                 <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider">PRESENT</span>
                 <CheckCircle2 size={12} className="absolute top-2 right-2 text-emerald-400" />
              </div>
              <div className="flex-1 bg-red-50/50 rounded-xl py-2 flex flex-col items-center justify-center relative border border-red-50">
                 <span className="text-lg font-bold text-red-500">{rec.absent}</span>
                 <span className="text-[9px] font-bold text-red-400 uppercase tracking-wider">ABSENT</span>
                 <ChevronRight size={14} className="absolute top-1/2 -translate-y-1/2 right-1 text-gray-400" />
                 <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-red-100 flex items-center justify-center text-[10px] text-red-400 font-bold">x</div>
              </div>
           </div>

           <div className="mt-4 h-1 w-full bg-gray-100 rounded-full overflow-hidden">
             <div className={`h-full ${rec.status === 'alert' ? 'bg-red-500' : rec.status === 'star' ? 'bg-emerald-500' : 'bg-amber-400'}`} style={{width: rec.percent}}></div>
           </div>
        </div>
      ))}

      <div className="mt-8 bg-white p-4 rounded-2xl">
         <h4 className="font-bold text-sm text-gray-800 mb-3">Attendance Guidelines</h4>
         <div className="space-y-2">
            <div className="flex items-center text-xs text-gray-600">
               <div className="w-3 h-3 rounded bg-emerald-500 mr-2"></div> 90%+ Excellent
            </div>
            <div className="flex items-center text-xs text-gray-600">
               <div className="w-3 h-3 rounded bg-amber-400 mr-2"></div> 75-89% Good
            </div>
         </div>
      </div>
    </div>
  );
}
