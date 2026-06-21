import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, UserCheck, GraduationCap, FileText, Settings, LogOut, Search, Bell } from 'lucide-react';
import { useMockData } from '../context/MockDataContext';

export default function AdminLayout() {
  const { currentUser, logout } = useMockData();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Academic', path: '/admin/academic', icon: GraduationCap },
    { name: 'Students', path: '/admin/students', icon: Users },
    { name: 'Teachers', path: '/admin/teachers', icon: UserCheck },
    { name: 'Exams', path: '/admin/exams', icon: FileText },
  ];

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden text-slate-800">
      {/* Sidebar */}
      <aside className="w-64 bg-indigo-900 flex flex-col shrink-0">
        <div className="p-6 flex items-center space-x-3">
          <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white font-bold text-2xl">
            S
          </div>
          <span className="text-white font-bold text-xl tracking-tight">SclConnect</span>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 mt-2 overflow-y-auto">
          <div className="text-indigo-300 text-[10px] uppercase font-bold tracking-widest px-3 mb-2">Management</div>
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
                  isActive ? 'bg-white/10 text-white' : 'text-indigo-100 hover:bg-white/5'
                }`
              }
            >
              <item.icon size={18} className="opacity-80" />
              <span className="text-sm">{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 bg-indigo-950/50 mt-auto">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-indigo-400 border-2 border-indigo-200 overflow-hidden flex items-center justify-center text-white font-bold">
              {currentUser?.name?.charAt(0) || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{currentUser?.name}</p>
              <p className="text-xs text-indigo-300 truncate">Super Admin</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="mt-3 flex items-center w-full px-3 py-2 text-sm text-red-300 hover:text-red-200 hover:bg-white/5 rounded-lg transition-colors"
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
            <div className="bg-indigo-50 px-3 py-1.5 rounded-md border border-indigo-100 flex items-center">
              <span className="text-indigo-600 font-bold text-sm">Session: 2025-26</span>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center bg-slate-100 rounded-full px-4 py-1.5">
              <Search size={14} className="text-slate-400 mr-2" />
              <input type="text" placeholder="Search..." className="bg-transparent border-none outline-none text-xs w-48 text-slate-700 font-bold" />
            </div>
            <div className="flex items-center space-x-3 border-l pl-6 border-slate-200">
              <button className="text-slate-400 hover:text-indigo-600 relative">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 bg-red-500 w-2 h-2 rounded-full"></span>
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
