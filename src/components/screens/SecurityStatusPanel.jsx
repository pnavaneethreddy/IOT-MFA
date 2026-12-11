import React from 'react';
import { ShieldCheck, Fingerprint, Key, Lock, Cpu, CheckCircle2, XCircle, AlertTriangle, RefreshCw } from 'lucide-react';

function StatusRow({ icon: Icon, label, status, detail, type }) {
  const cfg = {
    success: { bar: 'bg-green-500', badge: 'bg-green-50 text-green-700 border-green-200', dot: 'bg-green-500' },
    warning: { bar: 'bg-amber-400', badge: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-400' },
    danger:  { bar: 'bg-red-500',   badge: 'bg-red-50   text-red-700   border-red-200',   dot: 'bg-red-500' },
  }[type] || { bar: 'bg-slate-300', badge: 'bg-slate-50 text-slate-600 border-slate-200', dot: 'bg-slate-400' };

  return (
    <div className="flex items-center justify-between py-4 border-b border-slate-100 last:border-0">
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${type === 'success' ? 'bg-green-50' : type === 'warning' ? 'bg-amber-50' : 'bg-red-50'}`}>
          <Icon className={`w-4 h-4 ${type === 'success' ? 'text-green-600' : type === 'warning' ? 'text-amber-600' : 'text-red-600'}`} />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-800">{label}</p>
          <p className="text-xs text-slate-500 font-mono">{detail}</p>
        </div>
      </div>
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${cfg.badge}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`}></span>
        {status}
      </span>
    </div>
  );
}

export default function SecurityStatusPanel({ mfaState, onNavigate }) {
  const rows = [
    { icon: Fingerprint, label: 'Biometric Authentication', detail: 'Facial vector hash — SHA-256',    status: mfaState?.bioVerified   ? 'Verified'  : 'Pending',   type: mfaState?.bioVerified   ? 'success' : 'warning' },
    { icon: Key,         label: 'Cryptographic Token',       detail: 'HMAC-SHA256 TOTP (RFC 6238)',     status: mfaState?.tokenVerified ? 'Verified'  : 'Pending',   type: mfaState?.tokenVerified ? 'success' : 'warning' },
    { icon: ShieldCheck, label: 'MFA Status',                detail: 'Dual-factor validation result',   status: mfaState?.mfaVerified   ? 'Active'    : 'Incomplete', type: mfaState?.mfaVerified   ? 'success' : 'warning' },
    { icon: Lock,        label: 'Secure Session',            detail: 'TLS 1.3 / AES-256-GCM tunnel',   status: 'Active',   type: 'success' },
    { icon: Cpu,         label: 'IoT Gateway',               detail: 'GW-MASTER-01 — Zero Trust Edge', status: 'Protected', type: 'success' },
  ];

  const allGood = rows.every(r => r.type === 'success');
  const passedCount = rows.filter(r => r.type === 'success').length;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
      {/* Header */}
      <div className="pb-5 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900">Security Status</h1>
        <p className="text-sm text-slate-500 mt-1 font-mono">Real-time gateway security posture and authentication state</p>
      </div>

      {/* Summary banner */}
      <div className={`rounded-xl border p-5 flex items-center justify-between ${allGood ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200'}`}>
        <div className="flex items-center gap-3">
          {allGood
            ? <CheckCircle2 className="w-8 h-8 text-green-600" />
            : <AlertTriangle className="w-8 h-8 text-amber-600" />
          }
          <div>
            <p className={`text-base font-bold ${allGood ? 'text-green-900' : 'text-amber-900'}`}>
              {allGood ? 'Gateway Fully Secured' : 'Authentication Incomplete'}
            </p>
            <p className={`text-xs font-mono mt-0.5 ${allGood ? 'text-green-700' : 'text-amber-700'}`}>
              {passedCount} of {rows.length} security checks passed
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className={`text-3xl font-extrabold font-mono ${allGood ? 'text-green-700' : 'text-amber-700'}`}>
            {Math.round((passedCount / rows.length) * 100)}%
          </p>
          <p className="text-xs text-slate-500 font-mono">Security Score</p>
        </div>
      </div>

      {/* Status rows */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card px-6 py-2">
        <div className="py-3 border-b border-slate-100">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-mono">Gateway Security Status</p>
        </div>
        {rows.map((r, i) => <StatusRow key={i} {...r} />)}
      </div>

      {/* Encryption details */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-6">
        <h3 className="text-sm font-bold text-slate-800 mb-4">Encryption & Protocol Details</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs">
          {[
            { label: 'Transport',     value: 'TLS 1.3' },
            { label: 'Cipher',        value: 'AES-256-GCM' },
            { label: 'Key Exchange',  value: 'ECDHE' },
            { label: 'Hash (Bio)',    value: 'SHA-256' },
            { label: 'Token HMAC',    value: 'SHA-256' },
            { label: 'KDF',          value: 'PBKDF2' },
          ].map(item => (
            <div key={item.label} className="bg-slate-50 rounded-lg border border-slate-200 p-3">
              <p className="text-slate-400 text-[10px] uppercase tracking-wider">{item.label}</p>
              <p className="font-bold text-navy-700 mt-0.5">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <button onClick={() => onNavigate('mfa-hub')} className="flex items-center gap-2 px-4 py-2 bg-navy-700 hover:bg-navy-800 text-white text-sm font-semibold rounded-lg transition">
          <ShieldCheck className="w-4 h-4" />Re-authenticate
        </button>
        <button onClick={() => onNavigate('logs')} className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-lg border border-slate-200 transition">
          View Auth Logs
        </button>
      </div>
    </div>
  );
}
