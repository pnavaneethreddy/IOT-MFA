import React, { useState, useEffect, useRef } from 'react';
import { Camera, CheckCircle2, XCircle, RefreshCw, ArrowRight, User, Video, AlertCircle } from 'lucide-react';
import { analyzeFacialPresenceAndExtractHash } from '../../utils/crypto';
import { verifyBiometricApi } from '../../api/client';

export default function BiometricVerificationScreen({ mfaState, onNavigate, onBioSuccess, onBioFail, currentUsername = 'a.mercer@iot-security.edu' }) {
  const [scanState, setScanState] = useState(mfaState.bioVerified ? 'verified' : mfaState.bioFailed ? 'failed' : 'idle');
  const [cameraActive, setCA]     = useState(false);
  const [cameraError, setCE]      = useState('');
  const [failReason, setFR]       = useState('');
  const [confidence, setConf]     = useState('');

  const videoRef  = useRef(null);
  const streamRef = useRef(null);

  const startCamera = async () => {
    setCE('');
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' } });
      streamRef.current = s;
      if (videoRef.current) videoRef.current.srcObject = s;
      setCA(true);
    } catch { setCE('Camera not available. Please connect a webcam and allow access.'); setCA(false); }
  };

  const stopCamera = () => { streamRef.current?.getTracks().forEach(t => t.stop()); streamRef.current = null; setCA(false); };
  useEffect(() => { startCamera(); return () => stopCamera(); }, []);

  const handleScan = async () => {
    setScanState('scanning'); setFR('');
    setTimeout(async () => {
      const pr = await analyzeFacialPresenceAndExtractHash(videoRef.current);
      if (!pr.hasFace) { setFR(pr.reason || 'No face detected.'); setScanState('failed'); onBioFail(); return; }
      try {
        const db = await verifyBiometricApi(currentUsername, pr.hash);
        if (db.match) { setConf(db.confidence || '99.2%'); setScanState('verified'); onBioSuccess(pr.hash); }
        else { setFR(db.reason || 'Face does not match registered profile.'); setScanState('failed'); onBioFail(); }
      } catch (e) { setFR('Verification error: ' + e.message); setScanState('failed'); onBioFail(); }
    }, 2000);
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-slate-50 flex items-center justify-center p-4 py-10">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-panel overflow-hidden">
          <div className="bg-navy-900 px-8 py-6 text-center">
            <div className="w-11 h-11 rounded-xl bg-iot-brand mx-auto mb-3 flex items-center justify-center">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-lg font-bold text-white">Verify Your Identity</h2>
            <p className="text-xs text-slate-400 mt-1 font-mono">Factor 1 of 2 — Biometric facial verification</p>
          </div>

          <div className="p-8 space-y-5">
            {cameraError && (
              <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />{cameraError}
              </div>
            )}

            {/* Camera view */}
            <div className="relative w-full aspect-square max-w-xs mx-auto rounded-2xl overflow-hidden bg-slate-900 border-2 border-slate-200 shadow-card">
              <video ref={videoRef} autoPlay playsInline muted
                className={`absolute inset-0 w-full h-full object-cover transition-opacity ${
                  cameraActive && scanState !== 'verified' && scanState !== 'failed' ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {scanState === 'verified' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/95 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-green-900/30 border-2 border-green-400 flex items-center justify-center mb-3">
                    <CheckCircle2 className="w-9 h-9 text-green-400" />
                  </div>
                  <p className="text-sm font-bold text-green-400 font-mono">✓ Identity Verified</p>
                  <p className="text-[10px] text-slate-400 font-mono mt-1">Match confidence: {confidence}</p>
                </div>
              )}

              {scanState === 'failed' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/95 animate-fade-in p-4">
                  <div className="w-16 h-16 rounded-full bg-red-900/30 border-2 border-red-500 flex items-center justify-center mb-3">
                    <XCircle className="w-9 h-9 text-red-500" />
                  </div>
                  <p className="text-sm font-bold text-red-400 font-mono">✕ Verification Failed</p>
                  <p className="text-[10px] text-slate-300 font-mono mt-1 text-center">{failReason}</p>
                </div>
              )}

              {(scanState === 'idle' || scanState === 'scanning') && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className={`relative w-40 h-52 rounded-full border-2 flex items-center justify-center ${
                    scanState === 'scanning' ? 'border-iot-brand' : 'border-slate-500 border-dashed'
                  }`}>
                    {scanState === 'scanning' && <div className="absolute left-0 right-0 h-0.5 bg-iot-brand opacity-80 animate-scan" />}
                    {!cameraActive && <User className={`w-12 h-12 ${scanState === 'scanning' ? 'text-iot-brand' : 'text-slate-600'}`} />}
                    <span className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-iot-brand" />
                    <span className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-iot-brand" />
                    <span className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-iot-brand" />
                    <span className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-iot-brand" />
                  </div>
                  <p className="mt-3 text-xs text-white/80 font-mono bg-black/40 px-3 py-1 rounded-full">
                    {scanState === 'scanning' ? 'Scanning & querying profile...' : 'Position face inside the oval frame'}
                  </p>
                </div>
              )}
            </div>

            {/* Status strip */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-500">Profile: <span className="font-semibold text-slate-800">{currentUsername}</span></span>
              <span className={`font-semibold ${
                scanState === 'scanning' ? 'text-blue-600' :
                scanState === 'verified' ? 'text-green-600' :
                scanState === 'failed'   ? 'text-red-600' :
                'text-slate-500'
              }`}>
                {scanState === 'scanning' ? '⟳ Scanning...' :
                 scanState === 'verified' ? '✓ Verified' :
                 scanState === 'failed'   ? '✕ Failed' :
                 '● Ready'}
              </span>
            </div>

            {/* Actions */}
            <div className="space-y-2">
              {(scanState === 'idle' || scanState === 'failed') && (
                <button onClick={handleScan} className="w-full flex items-center justify-center gap-2 py-2.5 bg-navy-700 hover:bg-navy-800 text-white font-semibold rounded-lg transition text-sm">
                  {scanState === 'failed' ? <><RefreshCw className="w-4 h-4" />Try Again</> : <><Video className="w-4 h-4" />Scan Face</>}
                </button>
              )}
              {scanState === 'verified' && (
                <button onClick={() => onNavigate('token-verify')} className="w-full flex items-center justify-center gap-2 py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition text-sm">
                  Continue to Token Authentication
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
