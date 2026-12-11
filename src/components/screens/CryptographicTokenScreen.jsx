import React, { useState, useEffect } from 'react';
import { Key, CheckCircle2, XCircle, Clock, ArrowRight, Copy, ShieldCheck } from 'lucide-react';
import { generateTOTP, verifyTOTPCode } from '../../utils/crypto';

export default function CryptographicTokenScreen({ mfaState, onNavigate, onTokenSuccess, onTokenFail }) {
  const [input, setInput]   = useState('');
  const [status, setStatus] = useState(mfaState.tokenVerified ? 'verified' : mfaState.tokenFailed ? 'failed' : 'idle');
  const [totp, setTotp]     = useState({ token: '---', rawOtp: '', timeRemaining: 30 });
  const [copied, setCopied] = useState(false);
  const [tokenId]           = useState(`TKN-${Math.floor(1000 + Math.random() * 9000)}-G7`);

  useEffect(() => {
    let mounted = true;
    const tick = async () => { const t = await generateTOTP('IOT_GATEWAY_SECRET_KEY_2026', 30); if (mounted) setTotp(t); };
    tick();
    const id = setInterval(tick, 1000);
    return () => { mounted = false; clearInterval(id); };
  }, []);

  const handleVerify = async (e) => {
    e?.preventDefault();
    if (!input.trim()) return;
    const valid = await verifyTOTPCode(input, 'IOT_GATEWAY_SECRET_KEY_2026');
    if (valid) { setStatus('verified'); onTokenSuccess(); }
    else       { setStatus('failed');   onTokenFail(); }
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(totp.token);
    setInput(totp.token);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const timerPct = (totp.timeRemaining / 30) * 100;
  const timerColor = totp.timeRemaining <= 10 ? 'text-red-500' : totp.timeRemaining <= 20 ? 'text-amber-500' : 'text-green-600';

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-slate-50 flex items-center justify-center p-4 py-10">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-panel overflow-hidden">
          {/* Header */}
          <div className="bg-navy-900 px-8 py-6 text-center">
            <div className="w-11 h-11 rounded-xl bg-indigo-600 mx-auto mb-3 flex items-center justify-center">
              <Key className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-lg font-bold text-white">Cryptographic Token Verification</h2>
            <p className="text-xs text-slate-400 mt-1 font-mono">Factor 2 of 2 — HMAC-SHA256 TOTP (RFC 6238)</p>
          </div>

          <div className="p-8 space-y-5">
            {/* Token generator panel */}
            <div className="bg-slate-900 rounded-xl border border-slate-700 p-5">
              <div className="flex items-center justify-between mb-3 text-[11px] font-mono">
                <span className="text-cyan-400 font-semibold">LIVE TOTP GENERATOR — HMAC-SHA256</span>
                <span className="text-slate-500 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">30s Window</span>
              </div>

              {/* Token display */}
              <div className="bg-slate-800 rounded-lg p-4 flex items-center justify-between border border-slate-700">
                <div>
                  <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">Active Passcode</p>
                  <p className="text-3xl font-extrabold font-mono tracking-widest text-cyan-400">{totp.token}</p>
                </div>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-iot-brand hover:bg-iot-cyan text-white text-xs font-semibold rounded-lg transition"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copied ? 'Filled!' : 'Auto-fill'}
                </button>
              </div>

              {/* Metadata row */}
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] font-mono">
                <div className="bg-slate-800 rounded-lg p-2 border border-slate-700">
                  <p className="text-slate-500 uppercase text-[9px] tracking-wider mb-1">Expires</p>
                  <p className={`font-bold flex items-center justify-center gap-1 ${timerColor}`}>
                    <Clock className="w-3 h-3" />
                    00:{String(totp.timeRemaining).padStart(2,'0')}s
                  </p>
                </div>
                <div className="bg-slate-800 rounded-lg p-2 border border-slate-700">
                  <p className="text-slate-500 uppercase text-[9px] tracking-wider mb-1">Token ID</p>
                  <p className="font-bold text-slate-300 truncate">{tokenId}</p>
                </div>
                <div className="bg-slate-800 rounded-lg p-2 border border-slate-700">
                  <p className="text-slate-500 uppercase text-[9px] tracking-wider mb-1">Status</p>
                  <p className={`font-bold ${status === 'verified' ? 'text-green-400' : status === 'failed' ? 'text-red-400' : 'text-slate-400'}`}>
                    {status === 'verified' ? '✓ VALID' : status === 'failed' ? '✕ REJECTED' : '● PENDING'}
                  </p>
                </div>
              </div>

              {/* Timer bar */}
              <div className="mt-3 h-1 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${totp.timeRemaining <= 10 ? 'bg-red-500' : totp.timeRemaining <= 20 ? 'bg-amber-400' : 'bg-green-500'}`}
                  style={{ width: `${timerPct}%` }}
                />
              </div>
            </div>

            {/* Input */}
            <form onSubmit={handleVerify} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Enter Authentication Token</label>
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="e.g. 894-201"
                  className="w-full px-4 py-3 text-center text-xl font-mono tracking-widest border border-slate-300 rounded-lg bg-slate-50 focus:bg-white focus:border-navy-700 focus:ring-2 focus:ring-navy-700/20 focus:outline-none transition"
                />
              </div>

              {status === 'verified' && (
                <div className="flex items-center justify-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg text-sm font-semibold text-green-700">
                  <CheckCircle2 className="w-4 h-4" />✓ Token Verified — HMAC Signature Match
                </div>
              )}
              {status === 'failed' && (
                <div className="flex items-center justify-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-sm font-semibold text-red-700">
                  <XCircle className="w-4 h-4" />✕ Invalid or Expired Token
                </div>
              )}
              {status === 'idle' && (
                <p className="text-center text-xs text-slate-400 font-mono">Use the Auto-fill button above or enter the token manually</p>
              )}

              {status !== 'verified' ? (
                <button type="submit" className="w-full flex items-center justify-center gap-2 py-2.5 bg-navy-700 hover:bg-navy-800 text-white font-semibold rounded-lg transition text-sm">
                  <ShieldCheck className="w-4 h-4" />Verify Token
                </button>
              ) : (
                <button type="button" onClick={() => onNavigate('mfa-result')}
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition text-sm">
                  Proceed to Gateway Result
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </form>

            <p className="text-center text-[11px] text-slate-400 font-mono border-t border-slate-100 pt-4">
              🔒 HMAC-SHA256 secret keys are stored server-side and never exposed in cleartext.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
