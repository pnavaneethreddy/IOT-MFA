import React from 'react';
import { User, Fingerprint, Key, ShieldCheck, Lock, Server, Cpu, Cloud, ChevronDown, ArrowRight } from 'lucide-react';

const layers = [
  {
    icon: User,        label: 'IoT User',              sub: 'Initiates gateway access request',           color: 'border-slate-300 bg-white text-slate-700',         iconColor: 'text-slate-600', iconBg: 'bg-slate-100',
  },
  {
    icon: Fingerprint, label: 'Biometric Authentication', sub: 'Facial vector scan — SHA-256 hash comparison', color: 'border-blue-300 bg-blue-50 text-blue-800',     iconColor: 'text-blue-600',  iconBg: 'bg-blue-100',
    side: { label: 'MongoDB Atlas', sub: 'Enrolled facial hash lookup', pos: 'right' },
  },
  {
    icon: Key,         label: 'Cryptographic Token',   sub: 'HMAC-SHA256 TOTP — RFC 6238 (30s window)',   color: 'border-indigo-300 bg-indigo-50 text-indigo-800',   iconColor: 'text-indigo-600', iconBg: 'bg-indigo-100',
    side: { label: 'TOTP Engine', sub: 'Server-side secret key', pos: 'left' },
  },
  {
    icon: ShieldCheck, label: 'MFA Verification',       sub: 'Both factors validated — session issued',    color: 'border-navy-700 bg-navy-700 text-white',            iconColor: 'text-cyan-300',  iconBg: 'bg-white/10',
  },
  {
    icon: Lock,        label: 'Secure Session',         sub: 'TLS 1.3 / AES-256-GCM encrypted tunnel',    color: 'border-cyan-300 bg-cyan-50 text-cyan-800',          iconColor: 'text-cyan-600',  iconBg: 'bg-cyan-100',
  },
  {
    icon: Server,      label: 'Authentication Server',  sub: 'Express API — MongoDB Atlas backend',        color: 'border-slate-300 bg-white text-slate-700',         iconColor: 'text-slate-600', iconBg: 'bg-slate-100',
  },
  {
    icon: Cpu,         label: 'IoT Gateway',            sub: 'Edge node — GW-MASTER-01 — MQTT-TLS',        color: 'border-iot-brand bg-white text-slate-800',          iconColor: 'text-iot-brand', iconBg: 'bg-blue-50',
  },
  {
    icon: Cpu,         label: 'IoT Devices',            sub: 'Sensors, cameras, actuators — edge nodes',   color: 'border-slate-300 bg-slate-50 text-slate-700',      iconColor: 'text-slate-600', iconBg: 'bg-slate-100',
  },
  {
    icon: Cloud,       label: 'Cloud / Application',    sub: 'Telemetry storage — analytics dashboard',    color: 'border-slate-300 bg-white text-slate-700',         iconColor: 'text-slate-500', iconBg: 'bg-slate-100',
  },
];

const techStack = [
  { cat: 'Frontend',     items: ['React 19', 'Vite', 'TailwindCSS', 'Chart.js'] },
  { cat: 'Backend',      items: ['Node.js', 'Express 5', 'MongoDB Atlas', 'Mongoose'] },
  { cat: 'Cryptography', items: ['Web Crypto API', 'HMAC-SHA256', 'SHA-256', 'RFC 6238 TOTP'] },
  { cat: 'Security',     items: ['TLS 1.3', 'AES-256-GCM', 'PBKDF2', 'Zero Trust'] },
];

export default function SystemArchitecturePage({ onNavigate }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">System Architecture</h1>
        <p className="text-slate-500 mt-2 text-sm leading-relaxed">
          End-to-end architecture of the Multifactor Authentication Protocol for IoT Gateway using Biometric Authentication and Cryptographic Tokens.
        </p>
      </div>

      {/* Flow diagram */}
      <div className="flex flex-col items-center gap-0">
        {layers.map((layer, i) => {
          const Icon = layer.icon;
          return (
            <React.Fragment key={i}>
              <div className="relative w-full max-w-md">
                {/* Side annotation */}
                {layer.side && (
                  <div className={`absolute top-1/2 -translate-y-1/2 ${layer.side.pos === 'right' ? '-right-36' : '-left-36'} hidden lg:flex items-center gap-2`}>
                    {layer.side.pos === 'right' && <div className="w-12 h-px bg-slate-300 border-t border-dashed border-slate-300" />}
                    <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-[11px] font-mono text-slate-600 whitespace-nowrap">
                      <p className="font-semibold text-slate-700">{layer.side.label}</p>
                      <p className="text-slate-400 mt-0.5">{layer.side.sub}</p>
                    </div>
                    {layer.side.pos === 'left' && <div className="w-12 h-px border-t border-dashed border-slate-300" />}
                  </div>
                )}

                {/* Layer block */}
                <div className={`rounded-xl border-2 px-5 py-4 flex items-center gap-4 ${layer.color}`}>
                  <div className={`w-10 h-10 rounded-lg ${layer.iconBg} flex items-center justify-center shrink-0`}>
                    <Icon className={`w-5 h-5 ${layer.iconColor}`} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{layer.label}</p>
                    <p className={`text-[11px] font-mono mt-0.5 ${layer.label === 'MFA Verification' ? 'text-white/70' : 'text-slate-500'}`}>{layer.sub}</p>
                  </div>
                </div>
              </div>

              {i < layers.length - 1 && (
                <div className="flex flex-col items-center py-1">
                  <div className="w-px h-3 bg-slate-300" />
                  <ChevronDown className="w-4 h-4 text-slate-400 -mt-0.5" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Tech stack */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-6">
        <h3 className="text-sm font-bold text-slate-800 mb-4">Technology Stack</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
          {techStack.map(group => (
            <div key={group.cat}>
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">{group.cat}</p>
              <div className="space-y-1.5">
                {group.items.map(item => (
                  <div key={item} className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium">{item}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="flex flex-wrap justify-center gap-3">
        <button onClick={() => onNavigate('mfa-hub')} className="flex items-center gap-2 px-4 py-2 bg-navy-700 hover:bg-navy-800 text-white text-sm font-semibold rounded-lg transition">
          Try Interactive Demo <ArrowRight className="w-4 h-4" />
        </button>
        <button onClick={() => onNavigate('mfa-flow')} className="px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-lg border border-slate-200 transition">
          View MFA Flow
        </button>
      </div>
    </div>
  );
}
