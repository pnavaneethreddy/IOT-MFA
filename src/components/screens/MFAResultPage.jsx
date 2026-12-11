import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, ShieldCheck, ShieldAlert, ArrowRight, RefreshCw, Cpu, Fingerprint, Key } from 'lucide-react';

export default function MFAResultPage({ mfaState, onNavigate, resetMfa, onAccessGateway }) {
  const ok = mfaState.bioVerified && mfaState.tokenVerified && !mfaState.bioFailed && !mfaState.tokenFailed;

  useEffect(() => {
    if (ok) confetti({ particleCount: 60, spread: 55, origin: { y: 0.6 }, colors: ['#0284c7', '#059669', '#6366f1'] });
  }, [ok]);

  const factors = [
    { icon: Fingerprint, label: 'Biometric Authentication', verified: mfaState.bioVerified },
    { icon: Key,         label: 'Cryptographic Token',       verified: mfaState.tokenVerified },
    { icon: ShieldCheck, label: 'MFA Verification',          verified: ok },
  ];

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-slate-50 flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-panel overflow-hidden">
          {ok ? (
            <>
              {/* Success header */}
              <div className="bg-navy-900 px-8 py-8 text-center">
                <div className="w-16 h-16 rounded-full bg-green-900/30 border-2 border-green-400 flex items-center justify-center mx-auto mb-4 animate-pulse-ring">
                  <CheckCircle2 className="w-9 h-9 text-green-400" />
                </div>
                <h2 className="text-2xl font-extrabold text-white">Authentication Successful</h2>
                <p className="text-sm text-slate-400 mt-2">Both authentication factors have been successfully verified.</p>
              </div>

              <div className="p-8 space-y-5">
                {/* Factor summary */}
                <div className="space-y-2">
                  {factors.map(({ icon: Icon, label, verified }) => (
                    <div key={label} className={`flex items-center justify-between p-3.5 rounded-lg border ${
                      verified ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                    }`}>
                      <div className="flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 ${verified ? 'text-green-600' : 'text-red-600'}`} />
                        <span className="text-sm font-semibold text-slate-800">{label}</span>
                      </div>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        verified ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {verified ? '✓ Verified' : '✕ Failed'}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Session info */}
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 font-mono text-xs space-y-2">
                  <div className="flex justify-between"><span className="text-slate-500">Session Token</span><span className="font-semibold text-navy-700">JWT-AES256-{Math.random().toString(36).slice(2,8).toUpperCase()}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Access Level</span><span className="font-semibold text-green-700">Full Gateway Control</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Encryption</span><span className="font-semibold text-slate-700">TLS 1.3 / AES-256-GCM</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Session TTL</span><span className="font-semibold text-slate-700">30 minutes</span></div>
                </div>

                <button
                  onClick={onAccessGateway}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-iot-brand hover:bg-navy-700 text-white font-bold rounded-lg transition shadow-sm"
                >
                  <Cpu className="w-4 h-4" />
                  Access IoT Gateway
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Failure header */}
              <div className="bg-navy-900 px-8 py-8 text-center">
                <div className="w-16 h-16 rounded-full bg-red-900/30 border-2 border-red-500 flex items-center justify-center mx-auto mb-4">
                  <XCircle className="w-9 h-9 text-red-500" />
                </div>
                <h2 className="text-2xl font-extrabold text-white">Authentication Failed</h2>
                <p className="text-sm text-slate-400 mt-2">One or more authentication factors could not be verified.</p>
              </div>

              <div className="p-8 space-y-5">
                {factors.slice(0,2).map(({ icon: Icon, label, verified }) => (
                  <div key={label} className={`flex items-center justify-between p-3.5 rounded-lg border ${verified ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${verified ? 'text-green-600' : 'text-red-600'}`} />
                      <span className="text-sm font-semibold text-slate-800">{label}</span>
                    </div>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${verified ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {verified ? '✓ Verified' : '✕ Failed / Unverified'}
                    </span>
                  </div>
                ))}

                <div className="flex items-start gap-2 p-3.5 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                  <span><strong>Security Alert:</strong> Gateway access requires BOTH factors to pass validation. Re-initiate the verification pipeline to try again.</span>
                </div>

                <button
                  onClick={() => { resetMfa(); onNavigate('mfa-hub'); }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-navy-700 hover:bg-navy-800 text-white font-semibold rounded-lg transition text-sm"
                >
                  <RefreshCw className="w-4 h-4" />
                  Try Again
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
