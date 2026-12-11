import React from 'react';
import {
  LayoutDashboard, Cpu, ShieldCheck, Users, FileText,
  Sliders, Network, Lock, Activity
} from 'lucide-react';

const userMenu = (mfaState) => [
  { id: 'dashboard',      label: 'Dashboard',         icon: LayoutDashboard },
  { id: 'mfa-hub',        label: 'Authentication',     icon: ShieldCheck,  badge: mfaState?.mfaVerified ? 'Verified' : null },
  { id: 'devices',        label: 'IoT Devices',        icon: Cpu },
  { id: 'security-panel', label: 'Security Status',    icon: Lock },
  { id: 'architecture',   label: 'Architecture',       icon: Network },
];

const adminMenu = [
  { id: 'admin-dashboard', label: 'Dashboard',         icon: LayoutDashboard },
  { id: 'users',           label: 'User Management',   icon: Users },
  { id: 'devices',         label: 'IoT Devices',       icon: Cpu },
  { id: 'policy',          label: 'MFA Policies',      icon: Sliders },
  { id: 'logs',            label: 'Auth Logs',         icon: FileText, badge: 'Live' },
  { id: 'security-panel',  label: 'Security Reports',  icon: ShieldCheck },
];

export default function Sidebar({ currentScreen, onNavigate, userRole, mfaState }) {
  const items = userRole === 'admin' ? adminMenu : userMenu(mfaState);

  return (
    <aside className="hidden md:flex w-56 flex-col bg-white border-r border-slate-200 shrink-0 min-h-[calc(100vh-3.5rem)]">
      {/* Profile chip */}
      <div className="p-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-navy-700 text-white font-bold text-xs flex items-center justify-center shrink-0">
            {userRole === 'admin' ? 'AM' : 'MV'}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-800 truncate">
              {userRole === 'admin' ? 'Dr. Alex Mercer' : 'Marcus Vance'}
            </p>
            <p className="text-[11px] text-slate-500 capitalize truncate">
              {userRole === 'admin' ? 'Administrator' : 'Gateway Operator'}
            </p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between text-[11px] font-mono">
          <span className="text-slate-500">MFA Status</span>
          <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
            mfaState?.mfaVerified
              ? 'bg-green-50 text-green-700 border border-green-200'
              : 'bg-amber-50 text-amber-700 border border-amber-200'
          }`}>
            {mfaState?.mfaVerified ? '✓ Verified' : '● Pending'}
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-0.5">
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest px-2 py-2 font-mono">
          {userRole === 'admin' ? 'Administration' : 'Navigation'}
        </p>
        {items.map(item => {
          const Icon = item.icon;
          const active = currentScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-sm font-medium transition ${
                active
                  ? 'bg-navy-700 text-white'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`w-4 h-4 ${active ? 'text-cyan-300' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-semibold ${
                  item.badge === 'Verified'
                    ? 'bg-green-100 text-green-700'
                    : item.badge === 'Live'
                    ? 'bg-red-100 text-red-600 animate-pulse'
                    : 'bg-slate-100 text-slate-500'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-slate-100 font-mono text-[11px] text-slate-400 space-y-1">
        <div className="flex justify-between"><span>Node</span><span className="text-navy-700 font-semibold">GW-MASTER-01</span></div>
        <div className="flex justify-between"><span>TLS 1.3</span><span className="text-green-600 font-semibold">● Secure</span></div>
      </div>
    </aside>
  );
}
