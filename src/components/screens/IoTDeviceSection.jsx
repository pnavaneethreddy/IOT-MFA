import React, { useState } from 'react';
import { Cpu, Thermometer, Activity, Droplets, Camera, Zap, RefreshCw, ToggleLeft, ToggleRight, Wifi } from 'lucide-react';

const typeIcon = { sensor: Activity, camera: Camera, actuator: Zap };
const typeColor = { sensor: 'bg-blue-50 text-blue-700', camera: 'bg-purple-50 text-purple-700', actuator: 'bg-amber-50 text-amber-700' };

export default function IoTDeviceSection({ devices, setDevices, onLogEvent }) {
  const [refreshing, setRefreshing] = useState(null);

  const handleToggle = (id) => {
    setDevices(prev => prev.map(d => {
      if (d.id !== id) return d;
      const next = d.value === 'OFF' ? 'ON' : 'OFF';
      onLogEvent?.({ user: 'System', biometric: 'N/A', token: 'N/A', mfaResult: `ACTUATOR_${next}`, device: d.name, ipAddress: d.ip, status: 'Success' });
      return { ...d, value: next };
    }));
  };

  const handleRefresh = (id) => {
    setRefreshing(id);
    setTimeout(() => setRefreshing(null), 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">IoT Devices</h1>
          <p className="text-sm text-slate-500 mt-1 font-mono">Connected edge nodes — authenticated gateway access required</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
            <Wifi className="w-3 h-3" />{devices.filter(d => d.status === 'Online').length} Online
          </span>
          <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2.5 py-1.5 rounded-lg border border-slate-200">
            {devices.length} Total Nodes
          </span>
        </div>
      </div>

      {/* Device grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {devices.map(device => {
          const Icon = typeIcon[device.type] || Cpu;
          const colorCls = typeColor[device.type] || 'bg-slate-50 text-slate-600';
          const isRefreshing = refreshing === device.id;

          return (
            <div key={device.id} className="bg-white rounded-xl border border-slate-200 shadow-card hover:shadow-card-hover transition overflow-hidden">
              {/* Card header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className={`w-8 h-8 rounded-lg ${colorCls} flex items-center justify-center`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{device.name}</p>
                    <p className="text-[10px] font-mono text-slate-400">{device.id}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                  device.status === 'Online' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'
                }`}>
                  ● {device.status}
                </span>
              </div>

              {/* Reading */}
              <div className="px-5 py-5">
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <p className="text-[11px] text-slate-400 font-mono uppercase tracking-wider">{device.metricName || 'Reading'}</p>
                    <p className="text-3xl font-extrabold text-slate-900 font-mono mt-0.5">{device.value}</p>
                  </div>
                  {device.isAlert && (
                    <span className="text-[10px] font-mono font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded border border-amber-200">⚠ Alert</span>
                  )}
                </div>

                <div className="space-y-1 text-[11px] font-mono text-slate-400 mb-4">
                  <div className="flex justify-between"><span>Location</span><span className="text-slate-600 font-medium">{device.location}</span></div>
                  <div className="flex justify-between"><span>IP Address</span><span className="text-slate-600">{device.ip}</span></div>
                  <div className="flex justify-between"><span>Last Updated</span><span className="text-slate-600">{device.lastUpdated}</span></div>
                  {device.fps && <div className="flex justify-between"><span>Frame Rate</span><span className="text-slate-600">{device.fps} fps</span></div>}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  {device.toggleable ? (
                    <button
                      onClick={() => handleToggle(device.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition flex-1 justify-center ${
                        device.value === 'ON' ? 'bg-amber-100 text-amber-800 border border-amber-200 hover:bg-amber-200' : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      {device.value === 'ON' ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                      {device.value === 'ON' ? 'Turn OFF' : 'Turn ON'}
                    </button>
                  ) : (
                    <button
                      onClick={() => handleRefresh(device.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200 transition flex-1 justify-center"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
                      {isRefreshing ? 'Refreshing...' : 'Refresh'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
