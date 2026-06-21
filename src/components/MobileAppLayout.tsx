import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Home, MessageCircle, BookOpen, FileText, Wallet, Menu, Bell, User as UserIcon, X, Calendar, Bus, FileImage, Link2, CreditCard, LogOut, ArrowLeftRight } from 'lucide-react';
import { useMockData } from '../context/MockDataContext';

export default function MobileAppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { currentChildId, students, classes, logout } = useMockData();
  const navigate = useNavigate();

  const student = students.find(s => s.id === currentChildId);
  const studentClass = classes.find(c => c.id === student?.classId);

  if (!student) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Home', path: '/student/dashboard', icon: Home },
    { name: 'Messages', path: '/student/messages', icon: MessageCircle },
    { name: 'Homework', path: '/student/homework', icon: BookOpen },
    { name: 'Exams', path: '/student/exams', icon: FileText },
    { name: 'Fee', path: '/student/fee', icon: Wallet },
  ];

  return (
    <div className="flex flex-col h-screen bg-[#f8f9fe] font-sans overflow-hidden text-gray-800">
      
      {/* Top Header */}
      <header className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-b-3xl px-4 py-4 pt-6 flex items-center justify-between shadow-md relative z-20">
        <button onClick={() => setIsSidebarOpen(true)} className="p-2 -ml-2 rounded-full hover:bg-white/20">
          <Menu size={24} />
        </button>
        <div className="flex flex-col items-center flex-1">
          <span className="font-semibold text-lg">{student.name}</span>
          <span className="text-xs text-white/80">{studentClass?.name} - 2025-26</span>
        </div>
        <button className="p-2 -mr-2 rounded-full hover:bg-white/20 relative">
          <Bell size={24} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
      </header>
      
      {/* Absolute positioning for Avatar overlapping header/content boundary if needed, but keeping it simple based on ref */}
      <div className="flex justify-center -mt-6 relative z-30 pointer-events-none">
        <img src={student.avatar} alt="Student" className="w-16 h-16 rounded-full border-4 border-white shadow-sm pointer-events-auto object-cover bg-indigo-100" />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-20 mt-4 px-4 scroll-smooth">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-gray-100 px-2 py-2 flex justify-between items-center shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20 pb-4">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center p-2 min-w-[60px] transition-colors rounded-xl ${
                isActive ? 'text-indigo-600 font-medium' : 'text-gray-400 hover:text-indigo-400'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={22} className={isActive ? 'mb-1 stroke-[2.5px]' : 'mb-1'} />
                <span className="text-[10px]">{item.name}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
          <div className="relative w-80 bg-white h-full shadow-2xl flex flex-col transform transition-transform animate-in slide-in-from-left">
            <div className="p-4 border-b border-gray-100">
              <button onClick={() => setIsSidebarOpen(false)} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
                <X size={20} className="text-gray-600" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              
              <div>
                <p className="text-xs font-bold text-gray-400 tracking-wider mb-3 uppercase">Education</p>
                <div className="space-y-1">
                  <SidebarItem icon={BookOpen} label="Library" subLabel="Learning materials" color="text-purple-500" />
                  <SidebarItem icon={Calendar} label="Timetable" subLabel="Class schedule" color="text-indigo-500" />
                  <SidebarItem icon={BookOpen} label="Homework" subLabel="Assignments & tasks" color="text-orange-500" />
                  <SidebarItem icon={FileText} label="Scheduled Exams" subLabel="Upcoming tests" color="text-yellow-500" />
                  <SidebarItem icon={Link2} label="References" subLabel="Study resources" color="text-teal-500" />
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-gray-400 tracking-wider mb-3 uppercase">Others</p>
                <div className="space-y-1">
                  <SidebarItem icon={UserIcon} label="Attendance" subLabel="Track presence" color="text-emerald-500" />
                  <SidebarItem icon={Calendar} label="Calendar" subLabel="Events & holidays" color="text-indigo-400" />
                  <SidebarItem icon={Bus} label="Transport" subLabel="Bus tracking" color="text-teal-400" />
                  <SidebarItem icon={FileImage} label="Gallery" subLabel="Photos & videos" color="text-pink-500" />
                  <SidebarItem icon={MessageCircle} label="Circulars" subLabel="Announcements" color="text-orange-400" />
                  <SidebarItem icon={CreditCard} label="Fee" subLabel="Payments & dues" color="text-blue-500" />
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-gray-400 tracking-wider mb-3 uppercase">Account</p>
                <div className="space-y-1">
                  <SidebarItem icon={UserIcon} label="My Account" subLabel="Profile settings" color="text-indigo-500" />
                  <button onClick={() => { setIsSidebarOpen(false); navigate('/parent/select-child'); }} className="w-full flex items-center p-3 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className={`w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center mr-3 text-blue-500`}>
                      <ArrowLeftRight size={20} />
                    </div>
                    <div className="flex-1 text-left">
                      <h4 className="text-sm font-medium text-gray-800">Switch User</h4>
                      <p className="text-xs text-gray-400">Change account</p>
                    </div>
                  </button>
                  <button onClick={handleLogout} className="w-full flex items-center p-3 rounded-xl hover:bg-red-50 transition-colors">
                    <div className={`w-10 h-10 rounded-full bg-red-50 flex items-center justify-center mr-3 text-red-500`}>
                      <LogOut size={20} />
                    </div>
                    <div className="flex-1 text-left">
                      <h4 className="text-sm font-medium text-red-600">Logout</h4>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SidebarItem({ icon: Icon, label, subLabel, color }: any) {
  return (
    <button className="w-full flex items-center p-3 rounded-xl hover:bg-gray-50 transition-colors">
      <div className={`w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center mr-3 border border-gray-100 shadow-sm ${color}`}>
        <Icon size={20} />
      </div>
      <div className="flex-1 text-left">
        <h4 className="text-sm font-medium text-gray-800">{label}</h4>
        <p className="text-[10px] text-gray-400">{subLabel}</p>
      </div>
    </button>
  );
}
