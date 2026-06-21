import React from 'react';
import { Megaphone, BookOpen, ImageIcon, LogOut, Link2, Clock, Calendar as CalendarIcon, Bus, BookText } from 'lucide-react';
import { useMockData } from '../context/MockDataContext';

export default function StudentDashboard() {
  const { currentChildId, students, classes } = useMockData();
  
  // Just dummy data placeholders mimicking the screenshot
  const quickLinks = [
    { name: 'Circular', icon: Megaphone, color: 'text-red-500', bg: 'bg-red-50' },
    { name: 'Library', icon: BookOpen, color: 'text-purple-500', bg: 'bg-purple-50' },
    { name: 'Gallery', icon: ImageIcon, color: 'text-orange-500', bg: 'bg-orange-50' },
    { name: 'Permission', icon: LogOut, color: 'text-cyan-500', bg: 'bg-cyan-50' },
    { name: 'References', icon: Link2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Quick Links */}
      <div className="flex justify-between items-start pt-2 px-2">
        {quickLinks.map(link => (
          <button key={link.name} className="flex flex-col items-center group">
            <div className={`w-14 h-14 rounded-2xl ${link.bg} flex items-center justify-center mb-2 shadow-sm border border-white group-active:scale-95 transition-transform`}>
              <link.icon size={24} className={link.color} />
            </div>
            <span className="text-[11px] font-medium text-gray-600">{link.name}</span>
          </button>
        ))}
      </div>

      {/* Today's Classes Card */}
      <div className="bg-white rounded-3xl p-5 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border border-gray-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-2 h-full bg-purple-500 rounded-l-3xl"></div>
        <div className="flex justify-between items-center mb-4 pl-3">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mr-3">
              <Clock size={16} className="text-purple-600" />
            </div>
            <div>
              <h2 className="font-bold text-gray-800">Today's Classes</h2>
              <p className="text-[11px] text-gray-400">Friday</p>
            </div>
          </div>
          <button className="text-xs font-semibold text-indigo-600">View All</button>
        </div>
        
        <div className="grid grid-cols-2 gap-3 pl-3">
          <div className="bg-purple-50/50 p-3 rounded-xl border border-purple-50">
            <p className="text-xs font-bold text-indigo-600 mb-1">08:30</p>
            <p className="text-sm font-medium text-gray-800">II - Telugu</p>
          </div>
          <div className="bg-purple-50/50 p-3 rounded-xl border border-purple-50">
            <p className="text-xs font-bold text-indigo-600 mb-1">09:10</p>
            <p className="text-sm font-medium text-gray-800">Mathematics</p>
          </div>
          <div className="bg-purple-50/50 p-3 rounded-xl border border-purple-50">
            <p className="text-xs font-bold text-indigo-600 mb-1">10:05</p>
            <p className="text-sm font-medium text-gray-800">SEP</p>
          </div>
          <div className="bg-purple-50/50 p-3 rounded-xl border border-purple-50">
            <p className="text-xs font-bold text-indigo-600 mb-1">10:45</p>
            <p className="text-sm font-medium text-gray-800">Computers</p>
          </div>
        </div>
      </div>

      {/* Calendar Card */}
      <div className="bg-white rounded-3xl p-5 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border border-gray-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-2 h-full bg-orange-400 rounded-l-3xl"></div>
        <div className="flex justify-between items-center mb-4 pl-3">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center mr-3">
              <CalendarIcon size={16} className="text-orange-500" />
            </div>
            <div>
              <h2 className="font-bold text-gray-800">Calendar</h2>
              <p className="text-[11px] text-gray-400">Upcoming Events</p>
            </div>
          </div>
          <button className="text-xs font-semibold text-indigo-600">View All</button>
        </div>
        
        <div className="space-y-3 pl-3">
          <div className="bg-orange-50/50 p-3 rounded-xl border border-orange-50 flex items-center">
            <div className="text-center mr-4 w-12">
              <p className="text-xs font-bold text-indigo-600">28 Nov</p>
            </div>
            <p className="text-xs font-medium text-gray-700">Inter Branch SEP Competition (Cosmmos & Daffodils)</p>
          </div>
          <div className="bg-orange-50/50 p-3 rounded-xl border border-orange-50 flex items-center">
             <div className="text-center mr-4 w-12">
              <p className="text-xs font-bold text-indigo-600">22 Dec</p>
            </div>
            <p className="text-xs font-medium text-gray-700">National Mathematics Day Inter Branch</p>
          </div>
        </div>
      </div>

      {/* Transport Card */}
      <div className="bg-white rounded-3xl p-5 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border border-gray-50 relative overflow-hidden">
         <div className="absolute top-0 left-0 w-2 h-full bg-teal-400 rounded-l-3xl"></div>
         <div className="flex justify-between items-center mb-4 pl-3">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center mr-3">
              <Bus size={16} className="text-teal-600" />
            </div>
            <div>
              <h2 className="font-bold text-gray-800">Transport</h2>
              <p className="text-[11px] text-gray-400">Bus Tracking</p>
            </div>
          </div>
          <button className="text-xs font-semibold text-indigo-600">Track &gt;</button>
        </div>
        
        <div className="bg-teal-50/30 p-4 rounded-xl border border-teal-50 pl-4 flex gap-6">
           <div>
             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">ROUTE</p>
             <p className="text-sm font-bold text-gray-800">Route No 2</p>
           </div>
           <div>
             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">STOP</p>
             <p className="text-sm font-bold text-gray-800">Vivek Nagar Main Road</p>
           </div>
        </div>
      </div>
      
    </div>
  );
}
