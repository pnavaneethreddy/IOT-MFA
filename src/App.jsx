import React, { useState, useEffect } from 'react';

import Navbar          from './components/common/Navbar';
import Sidebar         from './components/common/Sidebar';
import QuickNavToolbar from './components/common/QuickNavToolbar';

import LandingPage                from './components/screens/LandingPage';
import LoginPage                  from './components/screens/LoginPage';
import RegistrationPage           from './components/screens/RegistrationPage';
import BiometricEnrollmentPage    from './components/screens/BiometricEnrollmentPage';
import MFAAuthenticationPage      from './components/screens/MFAAuthenticationPage';
import BiometricVerificationScreen from './components/screens/BiometricVerificationScreen';
import CryptographicTokenScreen   from './components/screens/CryptographicTokenScreen';
import MFAResultPage              from './components/screens/MFAResultPage';
import UserDashboard              from './components/screens/UserDashboard';
import IoTDeviceSection           from './components/screens/IoTDeviceSection';
import SecurityStatusPanel        from './components/screens/SecurityStatusPanel';
import AdminDashboard             from './components/screens/AdminDashboard';
import UserManagement             from './components/screens/UserManagement';
import AuthenticationLogs         from './components/screens/AuthenticationLogs';
import MFAPolicyPage              from './components/screens/MFAPolicyPage';
import SystemArchitecturePage     from './components/screens/SystemArchitecturePage';
import MFAFlowDiagramView         from './components/screens/MFAFlowDiagramView';

import { fetchUsersApi, fetchLogsApi, createLogApi, registerUserApi } from './api/client';
import { INITIAL_DEVICES, INITIAL_USERS, INITIAL_LOGS } from './data/mockData';

const DASHBOARD_SCREENS = ['dashboard','devices','security-panel','admin-dashboard','users','logs','policy'];

const EMPTY_MFA = { bioVerified: false, tokenVerified: false, bioFailed: false, tokenFailed: false, mfaVerified: false };

export default function App() {
  const [currentScreen,   setCurrentScreen]   = useState('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole,        setUserRole]        = useState('user');
  const [activeUsername,  setActiveUsername]  = useState('a.mercer@iot-security.edu');

  // ── MFA state machine ──────────────────────────────────────────
  const [mfaState, setMfaState] = useState(() => {
    try { const s = localStorage.getItem('IOT_MFA_STATE'); return s ? JSON.parse(s) : EMPTY_MFA; }
    catch { return EMPTY_MFA; }
  });

  useEffect(() => {
    localStorage.setItem('IOT_MFA_STATE', JSON.stringify(mfaState));
  }, [mfaState]);

  // ── Data ───────────────────────────────────────────────────────
  const [devices, setDevices] = useState(INITIAL_DEVICES);
  const [users,   setUsers]   = useState(INITIAL_USERS);
  const [logs,    setLogs]    = useState(INITIAL_LOGS);

  useEffect(() => {
    (async () => {
      const dbUsers = await fetchUsersApi();
      if (dbUsers?.length > 0) setUsers(dbUsers);
      const dbLogs  = await fetchLogsApi();
      if (dbLogs?.length  > 0) setLogs(dbLogs);
    })();
  }, []);

  // ── Logging ────────────────────────────────────────────────────
  const logEvent = async (entry) => {
    const rec = {
      id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toISOString().replace('T',' ').slice(0,19),
      ...entry,
    };
    setLogs(prev => [rec, ...prev]);
    await createLogApi(entry);
  };

  // ── MFA handlers ───────────────────────────────────────────────
  const handleBioSuccess = (hash = 'SHA256-BIO-VERIFIED') => {
    setMfaState(p => ({ ...p, bioVerified: true, bioFailed: false }));
    logEvent({ user: activeUsername, biometric: `PASSED (${hash.slice(0,12)}...)`, token: 'PENDING', mfaResult: 'IN_PROGRESS', device: 'Gateway Master Node', ipAddress: '192.168.1.45', status: 'Success' });
  };

  const handleBioFail = () => {
    setMfaState(p => ({ ...p, bioVerified: false, bioFailed: true }));
    logEvent({ user: activeUsername, biometric: 'FAILED (Hash Mismatch / No Face)', token: 'N/A', mfaResult: 'REJECTED', device: 'Gateway Master Node', ipAddress: '192.168.1.45', status: 'Failed' });
  };

  const handleTokenSuccess = () => {
    setMfaState(p => {
      const ok = p.bioVerified;
      logEvent({ user: activeUsername, biometric: 'PASSED (SHA-256)', token: 'PASSED (HMAC-SHA256)', mfaResult: ok ? 'SUCCESS' : 'PARTIAL', device: 'Gateway Master Node', ipAddress: '192.168.1.45', status: 'Success' });
      return { ...p, tokenVerified: true, tokenFailed: false, mfaVerified: ok };
    });
  };

  const handleTokenFail = () => {
    setMfaState(p => ({ ...p, tokenVerified: false, tokenFailed: true, mfaVerified: false }));
    logEvent({ user: activeUsername, biometric: 'PASSED', token: 'FAILED (Invalid Signature)', mfaResult: 'REJECTED', device: 'Gateway Master Node', ipAddress: '192.168.1.45', status: 'Failed' });
  };

  const handleResetMfa = () => setMfaState(EMPTY_MFA);

  const handleSimulateSuccess = () => setMfaState({ bioVerified: true, tokenVerified: true, bioFailed: false, tokenFailed: false, mfaVerified: true });
  const handleSimulateFailure = () => setMfaState({ bioVerified: true, tokenVerified: false, bioFailed: false, tokenFailed: true, mfaVerified: false });

  // ── Auth handlers ──────────────────────────────────────────────
  const handleLoginSuccess = (username) => {
    setIsAuthenticated(true);
    setActiveUsername(username);
    // Set role based on username
    setUserRole(username.includes('mercer') ? 'admin' : 'user');
    handleResetMfa();
    logEvent({ user: username, biometric: 'PENDING', token: 'PENDING', mfaResult: 'CHALLENGE_ISSUED', device: 'Gateway Master Node', ipAddress: '192.168.1.45', status: 'Success' });
    setCurrentScreen('mfa-hub');
  };

  const handleRegistrationSuccess = async (data) => {
    setActiveUsername(data.username || data.email);
    const res = await registerUserApi(data);
    if (res?.user) setUsers(prev => [res.user, ...prev]);
    logEvent({ user: data.fullName, biometric: 'PENDING_ENROLLMENT', token: 'GENERATED', mfaResult: 'REGISTERED', device: 'Gateway Master Node', ipAddress: '192.168.1.50', status: 'Success' });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    handleResetMfa();
    setCurrentScreen('landing');
  };

  // ── Layout ─────────────────────────────────────────────────────
  const showSidebar = DASHBOARD_SCREENS.includes(currentScreen);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">

      <Navbar
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
        isAuthenticated={isAuthenticated}
        userRole={userRole}
        setUserRole={setUserRole}
        onLogout={handleLogout}
        mfaState={mfaState}
      />

      <div className="flex-1 flex overflow-hidden">
        {showSidebar && (
          <Sidebar
            currentScreen={currentScreen}
            onNavigate={setCurrentScreen}
            userRole={userRole}
            mfaState={mfaState}
          />
        )}

        <main className="flex-1 overflow-y-auto bg-slate-50">

          {currentScreen === 'landing'       && <LandingPage onNavigate={setCurrentScreen} resetMfa={handleResetMfa} />}
          {currentScreen === 'login'         && <LoginPage onNavigate={setCurrentScreen} onLoginSuccess={handleLoginSuccess} />}
          {currentScreen === 'register'      && <RegistrationPage onNavigate={setCurrentScreen} onRegistrationSuccess={handleRegistrationSuccess} />}
          {currentScreen === 'bio-enroll'    && <BiometricEnrollmentPage onNavigate={setCurrentScreen} currentUsername={activeUsername} />}

          {currentScreen === 'mfa-hub'       && (
            <MFAAuthenticationPage
              mfaState={mfaState}
              onNavigate={setCurrentScreen}
              onSimulateSuccess={handleSimulateSuccess}
              onSimulateFailure={handleSimulateFailure}
              resetMfa={handleResetMfa}
            />
          )}

          {currentScreen === 'bio-verify'    && (
            <BiometricVerificationScreen
              mfaState={mfaState}
              onNavigate={setCurrentScreen}
              onBioSuccess={handleBioSuccess}
              onBioFail={handleBioFail}
              currentUsername={activeUsername}
            />
          )}

          {currentScreen === 'token-verify'  && (
            <CryptographicTokenScreen
              mfaState={mfaState}
              onNavigate={setCurrentScreen}
              onTokenSuccess={handleTokenSuccess}
              onTokenFail={handleTokenFail}
            />
          )}

          {currentScreen === 'mfa-result'    && (
            <MFAResultPage
              mfaState={mfaState}
              onNavigate={setCurrentScreen}
              resetMfa={handleResetMfa}
              onAccessGateway={() => setCurrentScreen('dashboard')}
            />
          )}

          {currentScreen === 'dashboard'     && <UserDashboard mfaState={mfaState} onNavigate={setCurrentScreen} devices={devices} />}
          {currentScreen === 'devices'       && <IoTDeviceSection devices={devices} setDevices={setDevices} onLogEvent={logEvent} />}
          {currentScreen === 'security-panel'&& <SecurityStatusPanel mfaState={mfaState} onNavigate={setCurrentScreen} />}
          {currentScreen === 'admin-dashboard'&& <AdminDashboard onNavigate={setCurrentScreen} />}
          {currentScreen === 'users'         && <UserManagement users={users} setUsers={setUsers} />}
          {currentScreen === 'logs'          && <AuthenticationLogs logs={logs} />}
          {currentScreen === 'policy'        && <MFAPolicyPage />}
          {currentScreen === 'architecture'  && <SystemArchitecturePage onNavigate={setCurrentScreen} />}
          {currentScreen === 'mfa-flow'      && <MFAFlowDiagramView onNavigate={setCurrentScreen} />}

        </main>
      </div>

      <QuickNavToolbar currentScreen={currentScreen} onNavigate={setCurrentScreen} resetMfa={handleResetMfa} />
    </div>
  );
}
