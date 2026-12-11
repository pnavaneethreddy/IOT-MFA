import React from 'react';
import { Users, Clock, Cpu, ShieldCheck, ShieldAlert, Activity, ArrowUpRight, BarChart2, PieChart } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend, Filler);

function StatCard({ title, value, sub, icon: Icon, iconBg, iconColor, highlight }) {
  return (
    <div className={`bg-white rounded-xl border p-5 shadow-card hover:shadow-card-hover transition ${highlight ? 'border-red-200 ring-2 ring-red-500/10' : 'border-slate-200'}`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{title}</span>
        <div className={`w-8 h-8 rounded-lg ${iconBg} flex items-center justify-center`}>
          <Icon className={`w-4 h-4 ${iconColor}`} />
        </div>
      </div>
      <p className="text-2xl font-bold text-slate-900 font-mono">{value}</p>
      <p className="text-xs text-slate-500 mt-1">{sub}</p>
    </div>
  );
}

export default function AdminDashboard({ onNavigate }) {
  const lineData = {
    labels: ['09:00','10:00','11:00','12:00','13:00','14:00','15:00'],
    datasets: [
      { label: 'Successful MFA',    data: [12,19,25,22,30,28,35], borderColor: '#059669', backgroundColor: 'rgba(5,150,105,0.08)', tension: 0.4, fill: true, pointRadius: 3 },
      { label: 'Failed MFA',        data: [1,0,2,1,0,1,0],        borderColor: '#dc2626', backgroundColor: 'rgba(220,38,38,0.08)',  tension: 0.4, fill: true, pointRadius: 3 },
    ],
  };
  const lineOpts = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { position: 'top', labels: { font: { family: 'JetBrains Mono', size: 11 }, boxWidth: 12 } } },
    scales: {
      y: { grid: { color: '#f1f5f9' }, ticks: { font: { family: 'JetBrains Mono', size: 11 } } },
      x: { grid: { color: '#f1f5f9' }, ticks: { font: { family: 'JetBrains Mono', size: 11 } } },
    },
  };

  const doughnutData = {
    labels: ['Sensors (Online)','Actuators (Online)','Cameras (Online)','Idle Nodes'],
    datasets: [{ data: [24,10,6,2], backgroundColor: ['#0284c7','#6366f1','#059669','#94a3b8'], borderWidth: 2, borderColor: '#fff' }],
  };
  const doughnutOpts = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom', labels: { font: { family: 'JetBrains Mono', size: 11 }, boxWidth: 12, padding: 12 } } },
  };

  const stats = [
    { title: 'Total Users',      value: '124',    sub: '+4 this week',        icon: Users,       iconBg: 'bg-blue-50',    iconColor: 'text-blue-600' },
    { title: 'Active Sessions',  value: '18',     sub: 'TLS 1.3 encrypted',   icon: Clock,       iconBg: 'bg-indigo-50',  iconColor: 'text-indigo-600' },
    { title: 'Connected Devices',value: '42',     sub: '100% reachable',       icon: Cpu,         iconBg: 'bg-cyan-50',    iconColor: 'text-cyan-600' },
    { title: 'Successful MFA',   value: '98.4%',  sub: 'High security level',  icon: ShieldCheck, iconBg: 'bg-green-50',   iconColor: 'text-green-600' },
    { title: 'Failed MFA',       value: '3',      sub: 'Blocked & flagged',    icon: ShieldAlert, iconBg: 'bg-red-50',     iconColor: 'text-red-600',  highlight: true },
    { title: 'Security Events',  value: '0 Critical', sub: 'No anomaly detected', icon: Activity, iconBg: 'bg-amber-50',   iconColor: 'text-amber-600' },
  ];

  const events = [
    { msg: '✓ Successful MFA: Dr. Alex Mercer — 192.168.1.45',              time: '15:22:04', type: 'success' },
    { msg: '✕ Token Failure: Unknown — 203.0.113.195 (Expired Token)',        time: '14:12:55', type: 'danger' },
    { msg: '✓ Successful MFA: Marcus Vance — 192.168.1.88',                  time: '15:05:18', type: 'success' },
    { msg: '⚠ Biometric Retry: David Chen — 198.51.100.42 (3rd attempt)',    time: '11:18:02', type: 'warning' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Administrator Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1 font-mono">System policies, user audit & edge telemetry control</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => onNavigate('policy')} className="px-3 py-1.5 bg-navy-700 hover:bg-navy-800 text-white text-xs font-semibold rounded-lg transition">Manage Policies</button>
          <button onClick={() => onNavigate('logs')}   className="px-3 py-1.5 bg-iot-brand hover:bg-iot-cyan text-white text-xs font-semibold rounded-lg transition">Security Logs</button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {stats.map((s, i) => <StatCard key={i} {...s} />)}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-card p-6">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-iot-brand" />Authentication Attempts — Success vs Failed
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">Real-time MFA verification handshake trends</p>
            </div>
            <span className="text-[11px] font-mono bg-slate-100 text-slate-600 px-2 py-1 rounded border border-slate-200">Today</span>
          </div>
          <div className="h-56"><Line data={lineData} options={lineOpts} /></div>
        </div>

        {/* Doughnut */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-card p-6">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <PieChart className="w-4 h-4 text-indigo-500" />Device Status
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">42 active nodes</p>
            </div>
          </div>
          <div className="h-56"><Doughnut data={doughnutData} options={doughnutOpts} /></div>
        </div>
      </div>

      {/* Recent events */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-slate-900">Recent Security Events</h3>
          <button onClick={() => onNavigate('logs')} className="text-xs text-iot-brand font-semibold hover:underline flex items-center gap-1">
            All Logs <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="space-y-2 font-mono text-xs">
          {events.map((ev, i) => (
            <div key={i} className={`flex items-center justify-between p-3 rounded-lg border ${
              ev.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' :
              ev.type === 'danger'  ? 'bg-red-50  border-red-200  text-red-800' :
              'bg-amber-50 border-amber-200 text-amber-800'
            }`}>
              <span className="font-medium">{ev.msg}</span>
              <span className="text-[11px] shrink-0 ml-4 opacity-70">{ev.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
