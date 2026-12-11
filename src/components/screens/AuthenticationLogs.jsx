import React, { useState } from 'react';
import { Search, Download, CheckCircle2, XCircle, AlertTriangle, Filter } from 'lucide-react';

function StatusBadge({ status }) {
  if (status === 'Success') return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-50 text-green-700 border border-green-200 font-mono">
      <CheckCircle2 className="w-3 h-3" />Success
    </span>
  );
  if (status === 'Failed') return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-50 text-red-700 border border-red-200 font-mono">
      <XCircle className="w-3 h-3" />Failed
    </span>
  );
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 font-mono">
      <AlertTriangle className="w-3 h-3" />Warning
    </span>
  );
}

export default function AuthenticationLogs({ logs }) {
  const [search, setSearch]   = useState('');
  const [status, setStatus]   = useState('All');
  const [device, setDevice]   = useState('All');

  const filtered = logs.filter(l => {
    const user  = l.user || '';
    const ip    = l.ipAddress || '';
    const id    = l.id || l.logId || '';
    const ms    = `${user} ${ip} ${id}`.toLowerCase();
    return ms.includes(search.toLowerCase())
      && (status === 'All' || l.status === status)
      && (device === 'All' || l.device === device);
  });

  const handleExport = () => {
    const header  = 'Timestamp,User,Biometric,Token,MFA Result,Device,IP,Status\n';
    const rows    = filtered.map(l =>
      `"${l.timestamp}","${l.user}","${l.biometric}","${l.token}","${l.mfaResult}","${l.device}","${l.ipAddress}","${l.status}"`
    ).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a'); a.href = url; a.download = 'auth_logs.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  const thCls = 'py-3 px-4 text-left text-[11px] font-semibold text-slate-400 uppercase tracking-wider font-mono';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Authentication Logs</h1>
          <p className="text-sm text-slate-500 mt-1 font-mono">Cryptographic & biometric verification security audit trail</p>
        </div>
        <button onClick={handleExport} className="flex items-center gap-1.5 px-3 py-1.5 bg-navy-700 hover:bg-navy-800 text-white text-xs font-semibold rounded-lg transition">
          <Download className="w-3.5 h-3.5" />Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-4 flex flex-wrap items-center gap-4 font-mono text-xs">
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Filter user, IP, log ID..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg bg-slate-50 focus:bg-white focus:border-navy-700 focus:ring-2 focus:ring-navy-700/10 focus:outline-none text-slate-900"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-500">Status:</span>
          <select value={status} onChange={e => setStatus(e.target.value)}
            className="border border-slate-300 rounded-lg px-2.5 py-2 bg-slate-50 focus:outline-none focus:border-navy-700 text-slate-800 font-medium text-xs">
            <option value="All">All</option>
            <option value="Success">✓ Success</option>
            <option value="Failed">✕ Failed</option>
            <option value="Warning">⚠ Warning</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-500">Device:</span>
          <select value={device} onChange={e => setDevice(e.target.value)}
            className="border border-slate-300 rounded-lg px-2.5 py-2 bg-slate-50 focus:outline-none focus:border-navy-700 text-slate-800 font-medium text-xs">
            <option value="All">All Devices</option>
            <option value="Gateway Master Node">Gateway Master Node</option>
            <option value="Gateway External Port">Gateway External Port</option>
            <option value="Gateway Node 02">Gateway Node 02</option>
          </select>
        </div>
        <span className="ml-auto text-slate-400">{filtered.length} record{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className={thCls}>Timestamp</th>
                <th className={thCls}>User</th>
                <th className={thCls}>Biometric</th>
                <th className={thCls}>Token</th>
                <th className={thCls}>MFA Result</th>
                <th className={thCls}>Device</th>
                <th className={thCls}>IP Address</th>
                <th className={`${thCls} text-center`}>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((l, i) => (
                <tr key={l.id || l.logId || i} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4 text-slate-400">{l.timestamp?.toString().slice(0,19)}</td>
                  <td className="py-3 px-4 font-semibold text-slate-800">{l.user}</td>
                  <td className={`py-3 px-4 ${l.biometric?.includes('FAILED') || l.biometric?.includes('Failed') ? 'text-red-600' : 'text-green-700'}`}>
                    {l.biometric}
                  </td>
                  <td className={`py-3 px-4 ${l.token?.includes('FAILED') || l.token?.includes('Failed') || l.token?.includes('Invalid') ? 'text-red-600' : 'text-green-700'}`}>
                    {l.token}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`font-bold ${l.mfaResult === 'SUCCESS' ? 'text-green-700' : l.mfaResult === 'REJECTED' ? 'text-red-600' : 'text-slate-600'}`}>
                      {l.mfaResult}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-500">{l.device}</td>
                  <td className="py-3 px-4 text-slate-400">{l.ipAddress}</td>
                  <td className="py-3 px-4 text-center"><StatusBadge status={l.status} /></td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="py-10 text-center text-sm text-slate-400">No logs match the current filter.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
