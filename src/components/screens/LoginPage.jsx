import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';

export default function LoginPage({ onNavigate, onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw]   = useState(false);
  const [error, setError]     = useState('');

  const fill = (role) => {
    setUsername(role === 'admin' ? 'a.mercer@iot-security.edu' : 'm.vance@iot-gateway.net');
    setPassword(role === 'admin' ? 'AdminPass2026!' : 'OperatorPass2026!');
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) { setError('Please fill in both fields.'); return; }
    setError('');
    onLoginSuccess(username);
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-panel overflow-hidden">
          {/* Header */}
          <div className="bg-navy-900 px-8 py-7 text-center">
            <div className="w-11 h-11 rounded-xl bg-iot-brand mx-auto mb-3 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-lg font-bold text-white">IoT Gateway Access</h2>
            <p className="text-xs text-slate-400 mt-1 font-mono">Biometric & Cryptographic Protocol Gateway</p>
          </div>

          {/* MFA notice */}
          <div className="px-8 pt-6">
            <div className="flex items-start gap-3 p-3.5 bg-blue-50 border border-blue-200 rounded-lg">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-blue-900">Protected by Multi-Factor Authentication</p>
                <p className="text-xs text-blue-700 mt-0.5">Your IoT gateway access requires additional verification after login.</p>
              </div>
            </div>
          </div>

          <div className="px-8 py-6 space-y-4">
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Username */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Username / Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-300 rounded-lg bg-slate-50 focus:bg-white focus:border-navy-700 focus:ring-2 focus:ring-navy-700/20 focus:outline-none transition text-slate-900 placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-700">Password</label>
                  <button type="button" onClick={() => alert('Demo: Reset link sent to registered email.')} className="text-xs text-iot-brand hover:underline">Forgot password?</button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full pl-9 pr-10 py-2.5 text-sm border border-slate-300 rounded-lg bg-slate-50 focus:bg-white focus:border-navy-700 focus:ring-2 focus:ring-navy-700/20 focus:outline-none transition text-slate-900 placeholder:text-slate-400"
                    required
                  />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Quick fill */}
              <div className="flex items-center justify-between text-xs text-slate-500 font-mono pt-1">
                <span>Demo accounts:</span>
                <div className="flex gap-1.5">
                  <button type="button" onClick={() => fill('admin')} className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 transition">Admin</button>
                  <button type="button" onClick={() => fill('user')}  className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 transition">Operator</button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-navy-700 hover:bg-navy-800 text-white font-semibold rounded-lg transition shadow-sm text-sm"
              >
                Login
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <p className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
              Don't have an account?{' '}
              <button onClick={() => onNavigate('register')} className="text-iot-brand font-semibold hover:underline">Create Account</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
