import React, { useState } from 'react';
import { Search, Filter, Eye, Edit2, UserX, UserCheck, X, ShieldCheck, CheckCircle2 } from 'lucide-react';

function StatusBadge({ val, type }) {
  const cfg = {
    success: 'bg-green-50 text-green-700 border-green-200',
    warning: 'bg-amber-50 text-amber-700 border-amber-200',
    danger:  'bg-red-50  text-red-700  border-red-200',
    neutral: 'bg-slate-100 text-slate-600 border-slate-200',
  }[type] || 'bg-slate-100 text-slate-600 border-slate-200';
  return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border font-mono ${cfg}`}>{val}</span>;
}

export default function UserManagement({ users, setUsers }) {
  const [search, setSearch]   = useState('');
  const [role, setRole]       = useState('All');
  const [selected, setSelected] = useState(null);
  const [editing, setEditing]   = useState(false);

  const toggleStatus = (id) => {
    setUsers(prev => prev.map(u =>
      (u.id || u.userId) === id ? { ...u, accountStatus: u.accountStatus === 'Active' ? 'Suspended' : 'Active' } : u
    ));
  };

  const filtered = users.filter(u => {
    const name  = u.name || u.fullName || '';
    const email = u.email || u.username || '';
    const id    = u.id || u.userId || '';
    const ms = `${name} ${email} ${id}`.toLowerCase();
    return ms.includes(search.toLowerCase()) && (role === 'All' || u.role === role);
  });

  const thCls = 'py-3 px-4 text-left text-[11px] font-semibold text-slate-400 uppercase tracking-wider font-mono';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
          <p className="text-sm text-slate-500 mt-1 font-mono">Enrolled gateway accounts & MFA policy status</p>
        </div>
        <button onClick={() => alert('Invitation email dispatched with enrollment token.')}
          className="px-3 py-1.5 bg-navy-700 hover:bg-navy-800 text-white text-xs font-semibold rounded-lg transition">
          + Add User
        </button>
      </div>

      {/* Filter bar */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-4 flex flex-col sm:flex-row items-center gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Search name, email, ID..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs border border-slate-300 rounded-lg bg-slate-50 focus:bg-white focus:border-navy-700 focus:ring-2 focus:ring-navy-700/10 focus:outline-none font-mono"
          />
        </div>
        <div className="flex items-center gap-2 font-mono text-xs">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-slate-500">Role:</span>
          <select value={role} onChange={e => setRole(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2 bg-slate-50 focus:outline-none focus:border-navy-700 text-slate-800 font-medium text-xs">
            <option value="All">All Roles</option>
            <option value="Administrator">Administrator</option>
            <option value="Security Auditor">Security Auditor</option>
            <option value="Gateway Operator">Gateway Operator</option>
            <option value="Field Researcher">Field Researcher</option>
            <option value="System Viewer">System Viewer</option>
          </select>
        </div>
        <span className="ml-auto text-xs font-mono text-slate-400">{filtered.length} user{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className={thCls}>User ID</th>
                <th className={thCls}>Name</th>
                <th className={thCls}>Email</th>
                <th className={thCls}>Role</th>
                <th className={thCls}>MFA Status</th>
                <th className={thCls}>Account</th>
                <th className={thCls}>Last Login</th>
                <th className={`${thCls} text-center`}>Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(u => {
                const id    = u.id || u.userId;
                const name  = u.name || u.fullName;
                const email = u.email || u.username;
                return (
                  <tr key={id} className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4 font-mono font-semibold text-navy-700">{id}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-navy-700 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                          {u.avatar || name?.slice(0,2).toUpperCase()}
                        </div>
                        <span className="font-semibold text-slate-800">{name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-500">{email}</td>
                    <td className="py-3 px-4">
                      <StatusBadge val={u.role} type="neutral" />
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge
                        val={u.mfaStatus}
                        type={u.mfaStatus?.includes('Active') ? 'success' : u.mfaStatus?.includes('Pending') ? 'warning' : 'danger'}
                      />
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge val={`● ${u.accountStatus}`} type={u.accountStatus === 'Active' ? 'success' : 'danger'} />
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-400">{u.lastLogin?.toString().slice(0,16) || '—'}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-1">
                        <button onClick={() => { setSelected(u); setEditing(false); }} title="View" className="p-1.5 rounded hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition"><Eye className="w-3.5 h-3.5" /></button>
                        <button onClick={() => { setSelected(u); setEditing(true); }}  title="Edit" className="p-1.5 rounded hover:bg-slate-100 text-iot-brand hover:text-navy-700 transition"><Edit2 className="w-3.5 h-3.5" /></button>
                        <button onClick={() => toggleStatus(id)} title={u.accountStatus === 'Active' ? 'Suspend' : 'Activate'}
                          className={`p-1.5 rounded transition ${u.accountStatus === 'Active' ? 'hover:bg-red-50 text-red-500' : 'hover:bg-green-50 text-green-600'}`}>
                          {u.accountStatus === 'Active' ? <UserX className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="py-10 text-center text-sm text-slate-400 font-mono">No users match the current filter.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail / Edit modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-panel w-full max-w-sm overflow-hidden animate-fade-in">
            <div className="flex items-center justify-between px-5 py-4 bg-navy-900 text-white">
              <p className="text-sm font-bold">{editing ? 'Edit User' : 'User Details'}</p>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-5 space-y-4 font-mono text-xs">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-11 h-11 rounded-xl bg-navy-700 text-white text-sm font-bold flex items-center justify-center">
                  {selected.avatar || (selected.name || selected.fullName)?.slice(0,2).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{selected.name || selected.fullName}</p>
                  <p className="text-slate-400">{selected.email || selected.username}</p>
                </div>
              </div>
              {[
                ['User ID',      selected.id || selected.userId],
                ['Role',         selected.role],
                ['MFA Status',   selected.mfaStatus],
                ['Account',      selected.accountStatus],
                ['Last Login',   selected.lastLogin?.toString().slice(0,16) || '—'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <span className="text-slate-400">{k}</span>
                  <span className="font-semibold text-slate-800">{v}</span>
                </div>
              ))}
              <button onClick={() => setSelected(null)} className="w-full mt-2 py-2 bg-navy-700 hover:bg-navy-800 text-white font-semibold rounded-lg transition text-xs">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
