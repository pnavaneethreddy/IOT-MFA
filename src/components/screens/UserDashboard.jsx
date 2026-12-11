import React from 'react';
import { ShieldCheck, Cpu, Clock, CheckCircle2, Wifi, Activity, ArrowUpRight } from 'lucide-react';

function StatCard({ title, value, sub, icon: Icon, iconColor, iconBg }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card hover:shadow-card-hover transition">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{title}</span>
        <div className={`w-8 h-8 rounded-lg ${iconBg} flex items-center justify-center`}>
          <Icon className={`w-4 h-4 ${iconColor}`} />
        </div>
      </div>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
      <p className="text-xs text-slate-500 mt-1">{sub}</p>
    </div>
  );
}

export default function UserDashboard({ mfaState, onNavigate, devices }) {
  const online = devices.filter(d => d.status === 'Online').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Secure IoT Gateway Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Welcome, Dr. Alex Mercer — real-time telemetry & authenticated gateway control.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>Gateway Online
          </span>
          <button onClick={() => onNavigate('devices')} className="flex items-center gap-1.5 px-3 py-1.5 bg-navy-700 hover:bg-navy-800 text-white text-xs font-semibold rounded-lg transition">
            Manage Devices <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Security overview card */}
      <div className="bg-navy-900 rounded-xl border border-navy-800 p-6 text-white">
        <div className="flex items-center justify-between border-b border-navy-800 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-iot-brand flex items-center justify-center">
              <ShieldCheck className="w-4.5 h-4.5 text-white w-[18px] h-[18px]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-mono">Gateway Security Overview</h3>
              <p className="text-[11px] text-slate-400 font-mono">Master Node: GW-MASTER-01</p>
            </div>
          </div>
          <span className="text-[11px] font-mono bg-iot-brand/20 text-cyan-300 px-2.5 py-1 rounded-full border border-iot-brand/30">AES-256 TLS Active</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
          {[
            { label: 'Gateway Status',  value: '● SECURE',      sub: 'Zero Trust Boundary',  color: 'text-green-400' },
            { label: 'Authentication',  value: '✓ MFA Enabled', sub: 'Biometric + Crypto',   color: 'text-cyan-400' },
            { label: 'Session',         value: '● Active',      sub: 'TTL: 28m remaining',   color: 'text-indigo-400' },
          ].map(item => (
            <div key={item.label} className="bg-navy-800 rounded-lg p-4 border border-navy-700">
              <p className="text-slate-400 uppercase text-[10px] tracking-wider mb-1">{item.label}</p>
              <p className={`text-base font-bold ${item.color}`}>{item.value}</p>
              <p className="text-slate-500 text-[10px] mt-0.5">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard title="Auth Status"       value="2 / 2 Factors" sub="Biometric & Token Verified" icon={ShieldCheck} iconBg="bg-blue-50"   iconColor="text-blue-600" />
        <StatCard title="Active Session"    value="28:45 min"      sub="JWT Token: TKN-9831"        icon={Clock}       iconBg="bg-indigo-50" iconColor="text-indigo-600" />
        <StatCard title="Connected Devices" value={`${online} / ${devices.length} Nodes`} sub="Telemetry Operational" icon={Cpu} iconBg="bg-cyan-50" iconColor="text-cyan-600" />
        <StatCard title="Security Events"   value="0 Threats"      sub="12 handshakes verified today" icon={Activity}  iconBg="bg-green-50"  iconColor="text-green-600" />
      </div>

      {/* Device quick view */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-base font-bold text-slate-900">Live Device Snapshot</h3>
            <p className="text-xs text-slate-500 font-mono mt-0.5">Edge nodes connected via authenticated MQTT-TLS</p>
          </div>
          <button onClick={() => onNavigate('devices')} className="text-xs text-iot-brand hover:underline font-semibold flex items-center gap-1">
            All Devices <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {devices.slice(0, 3).map(d => (
            <div key={d.id} className="bg-slate-50 rounded-lg border border-slate-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono text-slate-400 font-semibold">{d.id}</span>
                <span className="text-[10px] font-mono font-bold bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full">● {d.status}</span>
              </div>
              <p className="text-sm font-bold text-slate-800">{d.name}</p>
              <p className="text-xl font-bold text-iot-brand font-mono mt-1">{d.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
