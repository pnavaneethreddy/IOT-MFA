import React, { useState } from 'react';
import { UserPlus, User, Mail, Lock, Eye, EyeOff, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

export default function RegistrationPage({ onNavigate, onRegistrationSuccess }) {
  const [form, setForm] = useState({ fullName: '', username: '', email: '', password: '', confirm: '' });
  const [showPw, setShowPw]   = useState(false);
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState(false);

  const set = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName || !form.username || !form.email || !form.password) {
      setError('Please fill in all fields.'); return;
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match.'); return;
    }
    setError('');
    onRegistrationSuccess?.({ fullName: form.fullName, username: form.username, email: form.email, password: form.password });
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] bg-slate-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-panel p-8 text-center animate-fade-in">
          <div className="w-14 h-14 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Account Created Successfully</h2>
          <p className="text-sm text-slate-600 mb-6">Your gateway account has been registered. Complete biometric enrollment to activate MFA.</p>
          <div className="space-y-3">
            <button
              onClick={() => onNavigate('bio-enroll')}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-navy-700 hover:bg-navy-800 text-white font-semibold rounded-lg transition text-sm"
            >
              Enroll Biometric
              <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => onNavigate('login')} className="w-full py-2.5 text-sm text-slate-600 hover:text-slate-800 font-medium">Go to Login</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-slate-50 flex items-center justify-center p-4 py-10">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-panel overflow-hidden">
          {/* Header */}
          <div className="bg-navy-900 px-8 py-6 text-center">
            <div className="w-11 h-11 rounded-xl bg-iot-brand mx-auto mb-3 flex items-center justify-center">
              <UserPlus className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-lg font-bold text-white">Create Gateway Account</h2>
            <p className="text-xs text-slate-400 mt-1">Register for MFA-protected IoT gateway access</p>
          </div>

          <div className="px-8 py-6 space-y-4">
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { key: 'fullName',  label: 'Full Name',       icon: User,  type: 'text',     ph: 'Dr. Alex Mercer' },
                { key: 'username',  label: 'Username',        icon: User,  type: 'text',     ph: 'username' },
                { key: 'email',     label: 'Email Address',   icon: Mail,  type: 'email',    ph: 'email@institution.edu' },
              ].map(f => {
                const Icon = f.icon;
                return (
                  <div key={f.key}>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">{f.label}</label>
                    <div className="relative">
                      <Icon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type={f.type}
                        value={form[f.key]}
                        onChange={set(f.key)}
                        placeholder={f.ph}
                        className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-300 rounded-lg bg-slate-50 focus:bg-white focus:border-navy-700 focus:ring-2 focus:ring-navy-700/20 focus:outline-none transition"
                        required
                      />
                    </div>
                  </div>
                );
              })}

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={form.password}
                    onChange={set('password')}
                    placeholder="Min. 8 characters"
                    className="w-full pl-9 pr-10 py-2.5 text-sm border border-slate-300 rounded-lg bg-slate-50 focus:bg-white focus:border-navy-700 focus:ring-2 focus:ring-navy-700/20 focus:outline-none transition"
                    required
                  />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Confirm Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={form.confirm}
                    onChange={set('confirm')}
                    placeholder="Re-enter password"
                    className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-300 rounded-lg bg-slate-50 focus:bg-white focus:border-navy-700 focus:ring-2 focus:ring-navy-700/20 focus:outline-none transition"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-navy-700 hover:bg-navy-800 text-white font-semibold rounded-lg transition shadow-sm text-sm"
              >
                Create Account
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <p className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
              Already have an account?{' '}
              <button onClick={() => onNavigate('login')} className="text-iot-brand font-semibold hover:underline">Sign in</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
