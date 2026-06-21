import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMockData } from '../context/MockDataContext';
import { Parent } from '../types';
import { ChevronRight } from 'lucide-react';

export default function ParentSelectChild() {
  const { currentUser, students, selectChild, classes } = useMockData();
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'PARENT') {
      navigate('/login');
    }
  }, [currentUser, navigate]);

  if (!currentUser || currentUser.role !== 'PARENT') return null;

  const parent = currentUser as Parent;
  const parentChildren = students.filter(s => parent.students.includes(s.id));

  const handleSelect = (childId: string) => {
    selectChild(childId);
    navigate('/student/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#f8f9fe] flex flex-col font-sans text-gray-800">
      <header className="bg-white py-6 px-6 shadow-sm z-10 flex items-center justify-center relative">
        <h1 className="text-lg font-semibold tracking-tight text-gray-900">Select Your Child</h1>
      </header>

      <main className="flex-1 overflow-y-auto px-6 py-8">
        <div className="max-w-md mx-auto space-y-4 relative">
          
          {parentChildren.map(child => {
            const childClass = classes.find(c => c.id === child.classId);
            return (
              <button
                key={child.id}
                onClick={() => handleSelect(child.id)}
                className="w-full flex items-center bg-white p-4 rounded-2xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] active:scale-95 transition-transform text-left border border-gray-50"
              >
                <img src={child.avatar} alt={child.name} className="w-14 h-14 rounded-full bg-indigo-50 border-2 border-indigo-100 mr-4" />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-900">{child.name}</h3>
                  <p className="text-sm text-gray-500">Class {childClass?.name}</p>
                </div>
                <ChevronRight className="text-gray-300" />
              </button>
            )
          })}

          <div className="pt-8">
             <button className="w-full flex justify-center py-3 px-4 border border-indigo-200 text-indigo-600 rounded-xl bg-indigo-50/50 hover:bg-indigo-50 transition-colors font-medium text-sm">
                + Add Another Child
             </button>
          </div>
        </div>
      </main>
    </div>
  );
}
