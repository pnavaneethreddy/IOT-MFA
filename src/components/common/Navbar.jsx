import React, { useState } from 'react';
import {
  ShieldCheck, Menu, X, LayoutDashboard, LogOut, ChevronDown
} from 'lucide-react';

export default function Navbar({ currentScreen, onNavigate, isAuthenticated, userRole, setUserRole, onLogout, mfaState }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const nav = (id) => { onNavigate(id); setMobileOpen(false); };

  const links = [
    { id: 'landing',      label: 'Home' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'mfa-flow',     label: 'MFA Flow' },
    { id: 'mfa-hub',      label: 'Demo' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-navy-900 border-b border-navy-800 shadow-sm">
      {/* Slim announcement bar */}
      <div className="bg-navy-950 px-4 py-1 flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-navy-800">
        <span>
          <span className="text-cyan-400 font-semibold">ACADEMIC PROJECT</span>
          <span className="hidden sm:inline text-slate-500"> — Multifactor Authentication Protocol for IoT Gateway</span>
        </span>
        <button
          onClick={() => setUserRole(userRole === 'admin' ? 'user' : 'admin')}
          className="text-[10px] px-2 py-0.5 rounded bg-navy-800 border border-navy-700 text-cyan-300 hover:bg-navy-700 transition"
        >
          Switch to {userRole === 'admin' ? 'User' : 'Admin'} View
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => nav('landing')} className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-iot-brand flex items-center justify-center shadow-sm group-hover:bg-iot-cyan transition">
            <ShieldCheck className="w-4.5 h-4.5 text-white w-[18px] h-[18px]" />
          </div>
          <div className="leading-tight">
            <span className="text-white font-bold text-sm tracking-tight">IoT MFA Gateway</span>
            <span className="hidden sm:block text-[10px] text-slate-400 font-mono">Biometric + Cryptographic Token</span>
          </div>
        </button>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {links.map(l => (
            <button
              key={l.id}
              onClick={() => nav(l.id)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
                currentScreen === l.id || (l.id === 'mfa-hub' && ['mfa-hub','bio-verify','token-verify','mfa-result'].includes(currentScreen))
                  ? 'bg-navy-800 text-cyan-300'
                  : 'text-slate-300 hover:text-white hover:bg-navy-800'
              }`}
            >
              {l.label}
            </button>
          ))}

          <div className="w-px h-4 bg-navy-700 mx-2" />

          {isAuthenticated ? (
            <>
              <button
                onClick={() => nav(userRole === 'admin' ? 'admin-dashboard' : 'dashboard')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-1.5 transition ${
                  ['dashboard','admin-dashboard','devices','security-panel','users','logs','policy'].includes(currentScreen)
                    ? 'bg-iot-brand text-white'
                    : 'text-slate-300 hover:text-white hover:bg-navy-800'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                {userRole === 'admin' ? 'Admin Portal' : 'Dashboard'}
              </button>
              <button
                onClick={onLogout}
                className="px-3 py-1.5 rounded-md text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition flex items-center gap-1.5"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <button onClick={() => nav('login')} className="px-3 py-1.5 rounded-md text-sm font-medium text-slate-300 hover:text-white border border-navy-700 hover:bg-navy-800 transition">Login</button>
              <button onClick={() => nav('register')} className="px-3 py-1.5 rounded-md text-sm font-medium bg-iot-brand hover:bg-iot-cyan text-white transition shadow-sm">Register</button>
            </div>
          )}
        </nav>

        {/* Mobile toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-slate-300 hover:text-white">
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy-900 border-t border-navy-800 px-4 py-3 space-y-1">
          {links.map(l => (
            <button key={l.id} onClick={() => nav(l.id)} className="block w-full text-left px-3 py-2 rounded-md text-sm text-slate-300 hover:bg-navy-800 hover:text-white">
              {l.label}
            </button>
          ))}
          <div className="border-t border-navy-800 mt-2 pt-2 space-y-1">
            {isAuthenticated ? (
              <>
                <button onClick={() => nav(userRole === 'admin' ? 'admin-dashboard' : 'dashboard')} className="block w-full text-left px-3 py-2 rounded-md text-sm text-white font-medium bg-iot-brand">
                  {userRole === 'admin' ? 'Admin Portal' : 'Dashboard'}
                </button>
                <button onClick={onLogout} className="block w-full text-left px-3 py-2 rounded-md text-sm text-red-400 hover:bg-navy-800">Logout</button>
              </>
            ) : (
              <>
                <button onClick={() => nav('login')} className="block w-full text-left px-3 py-2 rounded-md text-sm text-slate-300 hover:bg-navy-800">Login</button>
                <button onClick={() => nav('register')} className="block w-full text-left px-3 py-2 rounded-md text-sm text-white bg-iot-brand">Register</button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
