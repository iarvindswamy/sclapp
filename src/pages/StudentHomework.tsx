import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function StudentHomework() {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState('27 NOV');

  const dates = [
    { day: '27', month: 'NOV', text: 'THU' },
    { day: '26', month: 'NOV', text: 'WED' },
    { day: '25', month: 'NOV', text: 'TUE' },
    { day: '24', month: 'NOV', text: 'MON' },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8">
      {/* Date Scroller */}
      <div className="flex items-center justify-between mb-6 bg-white p-2 rounded-2xl shadow-sm">
        <button className="p-2 text-gray-400 hover:text-gray-600"><ChevronLeft size={20}/></button>
        <div className="flex gap-2 overflow-x-auto no-scrollbar scroll-smooth">
          {dates.map((d, i) => {
            const isSelected = selectedDate === `${d.day} ${d.month}`;
            return (
              <button 
                key={i}
                onClick={() => setSelectedDate(`${d.day} ${d.month}`)}
                className={`flex flex-col items-center justify-center min-w-[60px] py-2 rounded-xl transition-colors ${
                  isSelected ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                <span className="text-lg font-bold">{d.day}</span>
                <span className={`text-[10px] font-medium leading-none ${isSelected ? 'text-indigo-100' : 'text-gray-400'}`}>{d.month}</span>
                <span className={`text-[9px] mt-1 ${isSelected ? 'text-indigo-200' : 'text-gray-400'}`}>{d.text}</span>
              </button>
            )
          })}
        </div>
        <button className="p-2 text-gray-400 hover:text-gray-600"><ChevronRight size={20}/></button>
      </div>

      {/* Homework Card */}
      <div className="bg-white rounded-3xl p-5 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border-t-4 border-t-orange-400 relative">
        <div className="flex items-center mb-4">
           <img src="https://cdn-icons-png.flaticon.com/512/3201/3201558.png" className="w-5 h-5 mr-2 opacity-80" alt="Homework" />
           <span className="font-bold text-gray-800 text-sm">Homework</span>
        </div>

        <div className="bg-[#f8f9fe] rounded-2xl p-4 space-y-4">
          <div>
            <h3 className="font-semibold text-gray-700 text-sm mb-1">Telugu</h3>
            <p className="text-gray-600 text-sm">L/W pg-60 (ఇ) in HW (2t) from TB</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-700 text-sm mb-1">Maths</h3>
            <p className="text-gray-600 text-sm">Prepare well for CT of Ch-1 on Monday</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-700 text-sm mb-1">Hindi</h3>
            <p className="text-gray-600 text-sm">Write वर्णमाला (1t) in HW</p>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center text-gray-400">
           <FileText size={16} className="mr-2" />
           <span className="text-xs">No attachments</span>
        </div>
      </div>
    </div>
  );
}
