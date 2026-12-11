import React, { useState } from 'react';
import { Fingerprint, Key, ShieldCheck, Lock, Cpu, CheckCircle2, XCircle, ChevronRight, ArrowRight, RefreshCw } from 'lucide-react';

const steps = [
  {
    id: 1, icon: Fingerprint, label: 'Biometric Authentication', color: 'blue',
    detail: 'User positions face in front of webcam. The system captures a live video frame and extracts an RGB luminance vector. A SHA-256 hash of this vector is compared against the enrolled hash stored in MongoDB Atlas.',
    inputs:  ['Live webcam frame', 'Enrolled SHA-256 facial hash'],
    outputs: ['Match / No-match decision', 'Confidence score'],
    crypto:  'SHA-256 facial vector hashing',
  },
  {
    id: 2, icon: Key, label: 'Cryptographic Token', color: 'indigo',
    detail: 'A time-based one-time password (TOTP) is generated using HMAC-SHA256 per RFC 6238. The 6-digit token changes every 30 seconds. The user enters the current token which is verified against the server-computed value.',
    inputs:  ['HMAC-SHA256 secret key', 'Current Unix timestamp'],
    outputs: ['Valid / Invalid token', 'Token expiry countdown'],
    crypto:  'HMAC-SHA256 TOTP (RFC 6238, 30s window)',
  },
  {
    id: 3, icon: ShieldCheck, label: 'MFA Verification', color: 'green',
    detail: 'Both factors must pass. If either fails, gateway access is denied and the event is logged. If both pass, a JWT session token is issued and a TLS 1.3 secure session is established.',
    inputs:  ['Biometric result', 'Token result'],
    outputs: ['JWT session token', 'Gateway access granted or denied'],
    crypto:  'AES-256-GCM session encryption',
  },
];

const colorMap = {
  blue:   { bg: 'bg-blue-50',   border: 'border-blue-200',   icon: 'text-blue-600',   iconBg: 'bg-blue-100',   text: 'text-blue-800' },
  indigo: { bg: 'bg-indigo-50', border: 'border-indigo-200', icon: 'text-indigo-600', iconBg: 'bg-indigo-100', text: 'text-indigo-800' },
  green:  { bg: 'bg-green-50',  border: 'border-green-200',  icon: 'text-green-600',  iconBg: 'bg-green-100',  text: 'text-green-800' },
};

export default function MFAFlowDiagramView({ onNavigate }) {
  const [active, setActive] = useState(null);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">MFA Flow Diagram</h1>
        <p className="text-slate-500 text-sm mt-2">Step-by-step walkthrough of the dual-factor authentication protocol for IoT gateway access.</p>
      </div>

      {/* Linear flow */}
      <div className="bg-navy-900 rounded-2xl p-6 border border-navy-800">
        <p className="text-[11px] font-mono font-semibold text-slate-400 uppercase tracking-wider mb-5">End-to-End Authentication Protocol</p>

        <div className="flex items-center justify-between overflow-x-auto pb-2 gap-3 min-w-0">
          {[
            { label: 'User', sub: 'Login', color: 'text-slate-300', dot: 'bg-slate-500' },
            null,
            { label: 'Biometric', sub: 'SHA-256', color: 'text-blue-300', dot: 'bg-blue-500' },
            null,
            { label: 'TOTP Token', sub: 'HMAC-SHA256', color: 'text-indigo-300', dot: 'bg-indigo-500' },
            null,
            { label: 'MFA Pass', sub: 'Validated', color: 'text-green-300', dot: 'bg-green-500' },
            null,
            { label: 'Session', sub: 'TLS 1.3', color: 'text-cyan-300', dot: 'bg-cyan-400' },
            null,
            { label: 'Gateway', sub: 'IoT Access', color: 'text-white', dot: 'bg-iot-brand' },
          ].map((node, i) =>
            node === null ? (
              <ChevronRight key={i} className="w-4 h-4 text-slate-600 shrink-0" />
            ) : (
              <div key={i} className="flex flex-col items-center text-center shrink-0 min-w-[64px]">
                <div className={`w-2.5 h-2.5 rounded-full ${node.dot} mb-1.5`} />
                <p className={`text-xs font-bold font-mono ${node.color}`}>{node.label}</p>
                <p className="text-[10px] text-slate-500 font-mono">{node.sub}</p>
              </div>
            )
          )}
        </div>
      </div>

      {/* Detail steps */}
      <div className="space-y-4">
        {steps.map(step => {
          const Icon = step.icon;
          const c    = colorMap[step.color];
          const open = active === step.id;
          return (
            <div key={step.id} className={`bg-white rounded-xl border shadow-card transition ${open ? c.border + ' ring-2 ring-offset-1 ring-' + step.color + '-300' : 'border-slate-200'}`}>
              <button
                onClick={() => setActive(open ? null : step.id)}
                className="w-full flex items-center justify-between px-5 py-4 text-left"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-lg ${c.iconBg} flex items-center justify-center shrink-0`}>
                    <Icon className={`w-4 h-4 ${c.icon}`} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Step {step.id} — {step.label}</p>
                    <p className="text-[11px] font-mono text-slate-400 mt-0.5">{step.crypto}</p>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${open ? 'rotate-90' : ''}`} />
              </button>

              {open && (
                <div className={`px-5 pb-5 space-y-4 border-t ${c.border} animate-fade-in`}>
                  <p className="text-sm text-slate-600 leading-relaxed pt-4">{step.detail}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
                    <div className={`${c.bg} border ${c.border} rounded-lg p-3`}>
                      <p className={`font-bold ${c.text} uppercase text-[10px] tracking-wider mb-2`}>Inputs</p>
                      {step.inputs.map(inp => (
                        <div key={inp} className="flex items-start gap-1.5 mt-1">
                          <span className={`mt-0.5 ${c.icon}`}>→</span>
                          <span className="text-slate-600">{inp}</span>
                        </div>
                      ))}
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                      <p className="font-bold text-slate-500 uppercase text-[10px] tracking-wider mb-2">Outputs</p>
                      {step.outputs.map(out => (
                        <div key={out} className="flex items-start gap-1.5 mt-1">
                          <CheckCircle2 className="w-3 h-3 text-green-500 mt-0.5 shrink-0" />
                          <span className="text-slate-600">{out}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Success / Failure paths */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="bg-green-50 border border-green-200 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <p className="text-sm font-bold text-green-800">Success Path</p>
          </div>
          <div className="space-y-1.5 text-xs font-mono text-green-700">
            {['✓ Biometric scan matches enrolled hash','✓ TOTP token valid within 30s window','✓ JWT session token issued','✓ TLS 1.3 tunnel established','✓ IoT gateway access granted'].map(s => <p key={s}>{s}</p>)}
          </div>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <XCircle className="w-5 h-5 text-red-600" />
            <p className="text-sm font-bold text-red-800">Failure Path</p>
          </div>
          <div className="space-y-1.5 text-xs font-mono text-red-700">
            {['✕ Face not detected or hash mismatch','✕ Token expired or HMAC invalid','✕ Max attempts exceeded — account locked','✕ Event logged with IP & timestamp','✕ Gateway access denied'].map(s => <p key={s}>{s}</p>)}
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-3">
        <button onClick={() => onNavigate('mfa-hub')} className="flex items-center gap-2 px-4 py-2 bg-navy-700 hover:bg-navy-800 text-white text-sm font-semibold rounded-lg transition">
          Try the Demo <ArrowRight className="w-4 h-4" />
        </button>
        <button onClick={() => onNavigate('architecture')} className="px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-lg border border-slate-200 transition">
          System Architecture
        </button>
      </div>
    </div>
  );
}
