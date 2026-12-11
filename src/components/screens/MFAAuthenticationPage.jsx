import React from 'react';
import { ShieldCheck, Fingerprint, Key, CheckCircle2, XCircle, Clock, ArrowRight, Cpu, ChevronRight, RefreshCw } from 'lucide-react';

function StepBadge({ state }) {
  if (state === 'verified') return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-green-50 text-green-700 border border-green-200"><CheckCircle2 className="w-3 h-3" />Verified</span>;
  if (state === 'failed')   return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-red-50 text-red-700 border border-red-200"><XCircle className="w-3 h-3" />Failed</span>;
  return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-500 border border-slate-200"><Clock className="w-3 h-3" />Pending</span>;
}

export default function MFAAuthenticationPage({ mfaState, onNavigate, onSimulateSuccess, onSimulateFailure, resetMfa }) {
  const steps = [
    {
      num: '01', label: 'Biometric Authentication', sub: 'Facial vector scan & hash comparison',
      icon: Fingerprint, iconColor: 'text-blue-600', iconBg: 'bg-blue-50',
      state: mfaState.bioVerified ? 'verified' : mfaState.bioFailed ? 'failed' : 'pending',
      action: 'bio-verify', actionLabel: mfaState.bioVerified ? 'Re-verify' : 'Start Biometric',
      enabled: true,
    },
    {
      num: '02', label: 'Cryptographic Token', sub: 'HMAC-SHA256 TOTP verification (RFC 6238)',
      icon: Key, iconColor: 'text-indigo-600', iconBg: 'bg-indigo-50',
      state: mfaState.tokenVerified ? 'verified' : mfaState.tokenFailed ? 'failed' : 'pending',
      action: 'token-verify', actionLabel: mfaState.tokenVerified ? 'Re-verify' : 'Enter Token',
      enabled: mfaState.bioVerified,
    },
    {
      num: '03', label: 'MFA Verification', sub: 'Dual-factor consolidation & session issuance',
      icon: ShieldCheck, iconColor: 'text-green-600', iconBg: 'bg-green-50',
      state: mfaState.mfaVerified ? 'verified' : 'pending',
      action: 'mfa-result', actionLabel: 'View Result',
      enabled: mfaState.bioVerified && mfaState.tokenVerified,
    },
  ];

  const flowNodes = [
    { label: 'BIOMETRIC', sub: 'Face Scan', done: mfaState.bioVerified, fail: mfaState.bioFailed },
    { label: 'CRYPTO TOKEN', sub: 'TOTP', done: mfaState.tokenVerified, fail: mfaState.tokenFailed },
    { label: 'MFA PASS', sub: 'Verified', done: mfaState.mfaVerified, fail: false },
    { label: 'SESSION', sub: 'TLS 1.3', done: mfaState.mfaVerified, fail: false },
    { label: 'GATEWAY', sub: 'IoT Access', done: mfaState.mfaVerified, fail: false },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Title */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-50 border border-navy-200 text-navy-700 text-xs font-semibold font-mono mb-3">
          <ShieldCheck className="w-3.5 h-3.5" />
          Authentication Protocol Hub
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Multi-Factor Authentication</h1>
        <p className="text-slate-500 text-sm mt-2">Two authentication factors are required to access the IoT Gateway.</p>
      </div>

      {/* Visual protocol flow */}
      <div className="bg-navy-900 rounded-xl p-5 border border-navy-800">
        <p className="text-[11px] font-mono font-semibold text-slate-400 uppercase tracking-wider mb-4">Protocol Architecture — Dual-Layer Edge Shield</p>
        <div className="flex items-center justify-between overflow-x-auto pb-1 gap-2 min-w-0">
          {flowNodes.map((n, i) => (
            <React.Fragment key={i}>
              <div className={`flex-shrink-0 px-3 py-2 rounded-lg border text-center min-w-[90px] text-xs font-mono transition ${
                n.fail ? 'bg-red-900/40 border-red-500/40 text-red-300' :
                n.done ? 'bg-green-900/30 border-green-500/40 text-green-300' :
                'bg-navy-800 border-navy-700 text-slate-400'
              }`}>
                <p className="font-bold">{n.label}</p>
                <p className="text-[10px] mt-0.5 opacity-70">{n.sub}</p>
                <p className="text-[10px] mt-1">{n.fail ? '✕' : n.done ? '✓' : '●'}</p>
              </div>
              {i < flowNodes.length - 1 && <ChevronRight className="w-4 h-4 text-slate-600 shrink-0 flex-shrink-0" />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Step cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div key={step.num} className={`bg-white rounded-xl border p-5 shadow-card transition ${
              step.state === 'verified' ? 'border-green-200 ring-2 ring-green-500/10' :
              step.state === 'failed'   ? 'border-red-200 ring-2 ring-red-500/10' :
              'border-slate-200'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider">Step {step.num}</span>
                <StepBadge state={step.state} />
              </div>
              <div className={`w-10 h-10 rounded-lg ${step.iconBg} flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${step.iconColor}`} />
              </div>
              <h3 className="text-sm font-bold text-slate-900 mb-1">{step.label}</h3>
              <p className="text-xs text-slate-500 mb-5 leading-relaxed">{step.sub}</p>
              <button
                onClick={() => onNavigate(step.action)}
                disabled={!step.enabled}
                className={`w-full flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition ${
                  step.enabled
                    ? step.state === 'verified'
                      ? 'bg-green-600 hover:bg-green-700 text-white'
                      : 'bg-navy-700 hover:bg-navy-800 text-white'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                {step.actionLabel}
                {step.enabled && <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </div>
          );
        })}
      </div>

      {/* Demo controls */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-slate-700">Simulation Controls</p>
          <p className="text-[11px] text-slate-400 font-mono mt-0.5">Test specific protocol scenarios for academic demonstration</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={onSimulateSuccess} className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold rounded-lg transition">Simulate Success</button>
          <button onClick={onSimulateFailure} className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-lg transition">Simulate Failure</button>
          <button onClick={resetMfa}          className="px-3 py-1.5 bg-slate-700 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition flex items-center gap-1"><RefreshCw className="w-3 h-3" />Reset</button>
        </div>
      </div>
    </div>
  );
}
