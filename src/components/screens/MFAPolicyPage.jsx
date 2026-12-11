import React, { useState } from 'react';
import { Sliders, Fingerprint, Key, Clock, Lock, ShieldCheck, CheckCircle2, Save, AlertTriangle } from 'lucide-react';
import { DEFAULT_MFA_POLICY } from '../../data/mockData';

function Toggle({ enabled, onToggle }) {
  return (
    <button type="button" onClick={onToggle}
      className={`relative inline-flex w-10 h-5 rounded-full transition-colors ${enabled ? 'bg-iot-brand' : 'bg-slate-300'}`}>
      <span className={`inline-block w-4 h-4 bg-white rounded-full shadow transform transition-transform mt-0.5 ${enabled ? 'translate-x-5' : 'translate-x-1'}`} />
    </button>
  );
}

function PolicyRow({ icon: Icon, iconBg, iconColor, title, desc, value, onToggle, isToggle }) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-slate-100 last:border-0">
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-lg ${iconBg} flex items-center justify-center shrink-0`}>
          <Icon className={`w-4 h-4 ${iconColor}`} />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-800">{title}</p>
          <p className="text-xs text-slate-400 font-mono">{desc}</p>
        </div>
      </div>
      {isToggle && (
        <div className="flex items-center gap-2 shrink-0">
          <span className={`text-[11px] font-semibold font-mono ${value ? 'text-green-600' : 'text-slate-400'}`}>
            {value ? 'Enabled' : 'Disabled'}
          </span>
          <Toggle enabled={value} onToggle={onToggle} />
        </div>
      )}
    </div>
  );
}

export default function MFAPolicyPage() {
  const [policy, setPolicy] = useState(DEFAULT_MFA_POLICY);
  const [saved, setSaved]   = useState(false);

  const toggle = (k) => setPolicy(p => ({ ...p, [k]: !p[k] }));
  const change = (e) => setPolicy(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3500);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
      {/* Header */}
      <div className="pb-5 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900">MFA Security Policy</h1>
        <p className="text-sm text-slate-500 mt-1 font-mono">Configure gateway dual-factor enforcement thresholds</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {saved && (
          <div className="flex items-center gap-2 p-3.5 bg-green-50 border border-green-200 rounded-xl text-sm font-semibold text-green-700 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Policy saved and deployed across all gateway nodes.
          </div>
        )}

        {/* Toggle settings */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-card">
          <div className="px-6 py-4 border-b border-slate-100">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-mono">Authentication Factors</p>
          </div>
          <div className="px-6">
            <PolicyRow
              icon={Fingerprint} iconBg="bg-blue-50" iconColor="text-blue-600"
              title="Biometric Authentication"
              desc="Enforce facial vector matching as first factor"
              value={policy.biometricEnabled}
              onToggle={() => toggle('biometricEnabled')}
              isToggle
            />
            <PolicyRow
              icon={Key} iconBg="bg-indigo-50" iconColor="text-indigo-600"
              title="Cryptographic Token"
              desc="Require HMAC-SHA256 TOTP as second factor"
              value={policy.cryptoTokenEnabled}
              onToggle={() => toggle('cryptoTokenEnabled')}
              isToggle
            />
          </div>
        </div>

        {/* Select & number settings */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-card">
          <div className="px-6 py-4 border-b border-slate-100">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-mono">Session & Token Settings</p>
          </div>
          <div className="px-6 py-2 divide-y divide-slate-100 space-y-0">
            {[
              {
                icon: Clock, iconBg: 'bg-cyan-50', iconColor: 'text-cyan-600',
                label: 'Session Duration', name: 'sessionDuration',
                desc: 'Automatic JWT token expiration timeout',
                type: 'select',
                options: ['15 minutes','30 minutes','1 hour','8 hours'],
              },
              {
                icon: ShieldCheck, iconBg: 'bg-amber-50', iconColor: 'text-amber-600',
                label: 'Max Authentication Attempts', name: 'maxAuthAttempts',
                desc: 'Account locked after exceeding failed attempts',
                type: 'number', min: 1, max: 10,
              },
              {
                icon: Lock, iconBg: 'bg-red-50', iconColor: 'text-red-600',
                label: 'Token Expiry Window', name: 'tokenExpiry',
                desc: 'TOTP passcode validity duration',
                type: 'select',
                options: ['1 minute','5 minutes','10 minutes'],
              },
            ].map(field => {
              const Icon = field.icon;
              return (
                <div key={field.name} className="flex items-center justify-between py-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg ${field.iconBg} flex items-center justify-center shrink-0`}>
                      <Icon className={`w-4 h-4 ${field.iconColor}`} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{field.label}</p>
                      <p className="text-xs text-slate-400 font-mono">{field.desc}</p>
                    </div>
                  </div>
                  <div className="shrink-0 ml-4">
                    {field.type === 'select' ? (
                      <select name={field.name} value={policy[field.name]} onChange={change}
                        className="text-xs font-mono font-semibold border border-slate-300 rounded-lg px-2.5 py-1.5 bg-slate-50 focus:outline-none focus:border-navy-700 text-slate-800">
                        {field.options.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : (
                      <input type="number" name={field.name} value={policy[field.name]} onChange={change}
                        min={field.min} max={field.max}
                        className="w-16 text-xs font-mono font-semibold border border-slate-300 rounded-lg px-2.5 py-1.5 bg-slate-50 focus:outline-none focus:border-navy-700 text-slate-800 text-center"
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Warning */}
        <div className="flex items-start gap-2 p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
          Policy changes take effect immediately and apply to all gateway sessions. Disabling either authentication factor reduces overall security posture.
        </div>

        <button type="submit"
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-navy-700 hover:bg-navy-800 text-white font-semibold rounded-lg transition text-sm">
          <Save className="w-4 h-4" />Save Policy
        </button>
      </form>
    </div>
  );
}
