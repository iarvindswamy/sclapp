import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, FileEdit, Calendar, LogOut, Bell, Search } from 'lucide-react';
import { useMockData } from '../context/MockDataContext';

export default function TeacherLayout() {
  const { currentUser, logout } = useMockData();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/teacher/dashboard', icon: LayoutDashboard },
    { name: 'Attendance', path: '/teacher/attendance', icon: CheckSquare },
    { name: 'Marks Entry', path: '/teacher/marks', icon: FileEdit },
    { name: 'Homework', path: '/teacher/homework', icon: Calendar },
  ];

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden text-slate-800">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 flex flex-col shrink-0">
        <div className="p-6 flex items-center space-x-3">
          <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white font-bold text-2xl">
            S
          </div>
          <span className="text-white font-bold text-xl tracking-tight">Teacher Portal</span>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 mt-2 overflow-y-auto">
          <div className="text-slate-400 text-[10px] uppercase font-bold tracking-widest px-3 mb-2">Workspace</div>
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
                  isActive ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon size={18} className={isActive ? '' : 'opacity-80'} />
                  <span className="text-sm">{item.name}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 bg-slate-950 mt-auto">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full border-2 border-indigo-400 overflow-hidden flex items-center justify-center text-indigo-400 font-bold bg-slate-800">
              {currentUser?.name?.charAt(0) || 'T'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{currentUser?.name}</p>
              <p className="text-xs text-slate-400 truncate">Faculty</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="mt-3 flex items-center w-full px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <LogOut size={16} className="mr-2 opacity-80" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shadow-sm z-10">
          <div className="flex items-center space-x-4">
             <h2 className="font-bold text-slate-700">Good Morning, {currentUser?.name?.split(' ')[0]}</h2>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3 pl-6">
              <button className="text-slate-400 hover:text-indigo-600 relative">
                <Bell size={20} />
              </button>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <section className="p-6 flex-1 space-y-6 overflow-y-auto">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
