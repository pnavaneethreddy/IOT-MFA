import React, { useState } from 'react';
import { Layers, ChevronUp, ChevronDown } from 'lucide-react';

const screens = [
  { id: 'landing',      label: 'Landing' },
  { id: 'login',        label: 'Login' },
  { id: 'register',     label: 'Register' },
  { id: 'bio-enroll',   label: 'Bio Enroll' },
  { id: 'mfa-hub',      label: 'MFA Hub' },
  { id: 'bio-verify',   label: 'Bio Verify' },
  { id: 'token-verify', label: 'Token Verify' },
  { id: 'mfa-result',   label: 'MFA Result' },
  { id: 'dashboard',    label: 'User Dashboard' },
  { id: 'devices',      label: 'IoT Devices' },
  { id: 'security-panel', label: 'Security Panel' },
  { id: 'admin-dashboard', label: 'Admin Dashboard' },
  { id: 'users',        label: 'User Mgmt' },
  { id: 'logs',         label: 'Auth Logs' },
  { id: 'policy',       label: 'MFA Policy' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'mfa-flow',     label: 'MFA Flow' },
];

export default function QuickNavToolbar({ currentScreen, onNavigate, resetMfa }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open && (
        <div className="mb-2 bg-white border border-slate-200 rounded-xl shadow-panel overflow-hidden w-52 animate-fade-in">
          <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 text-[10px] font-mono font-semibold text-slate-500 uppercase tracking-wider">
            Quick Navigation
          </div>
          <div className="max-h-72 overflow-y-auto p-1.5 space-y-0.5">
            {screens.map(s => (
              <button
                key={s.id}
                onClick={() => { if (s.id === 'mfa-hub') resetMfa?.(); onNavigate(s.id); setOpen(false); }}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition ${
                  currentScreen === s.id
                    ? 'bg-navy-700 text-white'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-2 bg-navy-700 hover:bg-navy-800 text-white rounded-xl shadow-panel text-xs font-semibold transition"
      >
        <Layers className="w-3.5 h-3.5" />
        Screens
        {open ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
      </button>
    </div>
  );
}
