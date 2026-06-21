import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMockData } from '../context/MockDataContext';

export default function Login() {
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const { login } = useMockData();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = login(mobile);
    if (!user) {
      setError('Invalid mobile number. Hint: use 9876543210 (Parent), 1234567890 (Admin), 9000000001 (Teacher)');
      return;
    }

    if (user.role === 'ADMIN') {
      navigate('/admin/dashboard');
    } else if (user.role === 'TEACHER') {
      navigate('/teacher/dashboard');
    } else if (user.role === 'PARENT') {
      navigate('/parent/select-child');
    }
  };

  const autofill = (num: string) => setMobile(num);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900 tracking-tight">
          SclConnect ERP
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Sign in to your account
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl sm:rounded-2xl sm:px-10 border border-slate-100">
          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label htmlFor="mobile" className="block text-sm font-medium text-slate-700">
                Mobile Number
              </label>
              <div className="mt-1">
                <input
                  id="mobile"
                  name="mobile"
                  type="text"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="appearance-none block w-full px-3 py-2.5 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="Enter 10 digit number"
                />
              </div>
            </div>

            {error && (
              <div className="text-red-500 text-sm">{error}</div>
            )}

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                Login with OTP
              </button>
            </div>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100">
            <p className="text-xs text-slate-500 font-medium mb-3">Quick Demo Logins:</p>
            <div className="space-y-2">
              <button onClick={() => autofill('9876543210')} className="w-full text-left text-sm py-2 px-3 rounded-md bg-slate-50 hover:bg-slate-100 text-slate-700">Login as Parent (3 kids)</button>
              <button onClick={() => autofill('9876543211')} className="w-full text-left text-sm py-2 px-3 rounded-md bg-slate-50 hover:bg-slate-100 text-slate-700">Login as Parent (1 kid)</button>
              <button onClick={() => autofill('1234567890')} className="w-full text-left text-sm py-2 px-3 rounded-md bg-slate-50 hover:bg-slate-100 text-slate-700">Login as Admin</button>
              <button onClick={() => autofill('9000000001')} className="w-full text-left text-sm py-2 px-3 rounded-md bg-slate-50 hover:bg-slate-100 text-slate-700">Login as Teacher</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
