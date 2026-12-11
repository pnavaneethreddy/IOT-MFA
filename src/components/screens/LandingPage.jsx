import React from 'react';
import { ShieldCheck, Fingerprint, Key, Cpu, ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';

const features = [
  {
    icon: Fingerprint,
    color: 'bg-blue-50 text-blue-700',
    title: 'Biometric Security',
    desc: 'Verify gateway users using real-time facial vector analysis. Enrollment and verification are stored as cryptographic hashes — biometric data never leaves the device in raw form.',
  },
  {
    icon: Key,
    color: 'bg-indigo-50 text-indigo-700',
    title: 'Cryptographic Security',
    desc: 'Authenticate access using HMAC-SHA256 time-based one-time passwords (TOTP, RFC 6238). Tokens expire every 30 seconds and are unique to each session.',
  },
  {
    icon: Cpu,
    color: 'bg-cyan-50 text-cyan-700',
    title: 'IoT Gateway Protection',
    desc: 'Both factors must pass before a session is established with the IoT gateway. All access attempts are logged with full audit trails for security compliance.',
  },
];

const flowSteps = [
  { label: 'User',                sub: 'Initiates login request' },
  { label: 'Biometric Auth',      sub: 'Facial recognition scan' },
  { label: 'Cryptographic Token', sub: 'HMAC-SHA256 TOTP' },
  { label: 'MFA Verification',    sub: 'Both factors validated' },
  { label: 'IoT Gateway',         sub: 'Secure session established' },
  { label: 'IoT Devices',         sub: 'Sensors, actuators, cameras' },
];

export default function LandingPage({ onNavigate, resetMfa }) {
  return (
    <div className="bg-white">
      {/* ── Hero ── */}
      <section className="border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-16">
          {/* Copy */}
          <div className="flex-1 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-50 border border-navy-200 text-navy-700 text-xs font-semibold font-mono mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-iot-brand animate-pulse"></span>
              Academic Research Project — IoT Security
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
              Secure IoT Access with{' '}
              <span className="text-iot-brand">Multi-Factor</span>{' '}
              Authentication
            </h1>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">
              Protect IoT gateway access using biometric authentication and cryptographic tokens. A dual-layer security protocol for industrial and academic IoT environments.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => { resetMfa?.(); onNavigate('login'); }}
                className="flex items-center gap-2 px-5 py-2.5 bg-navy-700 hover:bg-navy-800 text-white font-semibold rounded-lg transition shadow-sm text-sm"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('architecture')}
                className="flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-lg border border-slate-200 transition text-sm"
              >
                View Architecture
              </button>
            </div>
            {/* Trust row */}
            <div className="mt-10 flex flex-wrap gap-4 text-xs text-slate-500 font-mono">
              {['HMAC-SHA256 TOTP', 'AES-256 Encryption', 'RFC 6238 Compliant', 'Zero Trust Architecture'].map(t => (
                <span key={t} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Auth flow diagram */}
          <div className="flex-shrink-0 w-full max-w-xs">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-card">
              <p className="text-[11px] font-mono font-semibold text-slate-400 uppercase tracking-wider mb-4 text-center">Authentication Flow</p>
              <div className="flex flex-col items-center gap-0">
                {flowSteps.map((step, i) => (
                  <React.Fragment key={i}>
                    <div className={`w-full px-4 py-2.5 rounded-lg border text-center ${
                      step.label === 'MFA Verification'
                        ? 'bg-navy-700 border-navy-600 text-white'
                        : step.label === 'IoT Gateway'
                        ? 'bg-iot-brand border-iot-brand text-white'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}>
                      <p className="text-sm font-semibold">{step.label}</p>
                      <p className={`text-[11px] font-mono mt-0.5 ${
                        step.label === 'MFA Verification' || step.label === 'IoT Gateway'
                          ? 'text-white/70'
                          : 'text-slate-400'
                      }`}>{step.sub}</p>
                    </div>
                    {i < flowSteps.length - 1 && (
                      <div className="flex flex-col items-center py-1">
                        <div className="w-px h-3 bg-slate-300"></div>
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400 -mt-0.5" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="bg-slate-50 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-slate-900">Core Security Components</h2>
            <p className="text-slate-500 mt-2 text-sm">Three pillars of the MFA gateway protection system</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="bg-white rounded-xl border border-slate-200 p-6 shadow-card hover:shadow-card-hover transition">
                  <div className={`w-10 h-10 rounded-lg ${f.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-6xl mx-auto px-6 py-14 text-center">
        <div className="max-w-xl mx-auto">
          <ShieldCheck className="w-10 h-10 text-iot-brand mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Ready to explore the demo?</h2>
          <p className="text-slate-500 text-sm mb-6">Walk through a complete MFA authentication flow — biometric scan, token verification, and gateway access.</p>
          <div className="flex justify-center gap-3">
            <button
              onClick={() => { resetMfa?.(); onNavigate('mfa-hub'); }}
              className="flex items-center gap-2 px-5 py-2.5 bg-iot-brand hover:bg-iot-cyan text-white font-semibold rounded-lg transition shadow-sm text-sm"
            >
              Interactive Demo
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('mfa-flow')}
              className="px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-lg border border-slate-200 transition text-sm"
            >
              View MFA Flow
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
