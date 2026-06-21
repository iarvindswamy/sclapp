import React from 'react';
import { useMockData } from '../context/MockDataContext';

export default function StudentFee() {
  const { fees } = useMockData();
  
  return (
    <div className="space-y-4 animate-in fade-in duration-500 pb-8">
      {fees.length === 0 ? (
        <div className="text-center p-8 text-gray-400 font-medium">No pending fees</div>
      ) : (
        fees.map(fee => (
          <div key={fee.id} className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] border-l-4 border-l-orange-400">
            <div className="flex justify-between items-start mb-2">
               <div>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider mb-2 inline-block bg-orange-50 text-orange-600">
                    ● {fee.status}
                  </span>
                  <h3 className="font-bold text-gray-800">{fee.type}</h3>
                  <p className="text-xs text-gray-500 mt-1">Due: {new Date(fee.dueDate).toLocaleDateString()}</p>
               </div>
               <div className="text-right">
                  <p className="text-xl font-bold text-orange-600">₹{fee.amount}</p>
               </div>
            </div>
            {fee.status === 'Pending' && (
              <div className="mt-4 pt-4 border-t border-gray-50 flex">
                <button className="flex-1 bg-indigo-600 text-white font-bold text-sm py-2 rounded-xl shadow-sm hover:bg-indigo-700 transition">
                   Pay Now
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
