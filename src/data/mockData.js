// Mock Data for IoT MFA Gateway Academic Project

export const INITIAL_DEVICES = [
  {
    id: "DEV-TMP-01",
    name: "Temperature Sensor",
    type: "sensor",
    status: "Online",
    value: "28°C",
    metricName: "Temperature",
    lastUpdated: "Just now",
    ip: "192.168.1.101",
    location: "Server Room A",
    history: [26, 27, 27.5, 28, 28.2, 28]
  },
  {
    id: "DEV-MOT-02",
    name: "Motion Sensor",
    type: "sensor",
    status: "Online",
    value: "Not Detected",
    metricName: "Motion",
    lastUpdated: "2 mins ago",
    ip: "192.168.1.102",
    location: "Main Entrance",
    isAlert: false
  },
  {
    id: "DEV-HUM-03",
    name: "Humidity Sensor",
    type: "sensor",
    status: "Online",
    value: "62%",
    metricName: "Humidity",
    lastUpdated: "1 min ago",
    ip: "192.168.1.103",
    location: "Server Room A",
    history: [60, 61, 62, 62, 63, 62]
  },
  {
    id: "DEV-CAM-04",
    name: "Security Camera Node",
    type: "camera",
    status: "Online",
    value: "Monitoring",
    metricName: "Status",
    lastUpdated: "Live",
    ip: "192.168.1.104",
    location: "Gateway Corridor",
    fps: 30
  },
  {
    id: "DEV-ACT-05",
    name: "Gateway Actuator Relay",
    type: "actuator",
    status: "Online",
    value: "OFF",
    metricName: "State",
    lastUpdated: "5 mins ago",
    ip: "192.168.1.105",
    location: "Power Distribution",
    toggleable: true
  }
];

export const INITIAL_USERS = [
  {
    id: "USR-1001",
    name: "Dr. Alex Mercer",
    email: "a.mercer@iot-security.edu",
    role: "Administrator",
    mfaStatus: "Enrolled & Active",
    accountStatus: "Active",
    lastLogin: "2026-09-27 15:10:22",
    avatar: "AM"
  },
  {
    id: "USR-1002",
    name: "Prof. Elena Rostova",
    email: "e.rostova@cyber-lab.org",
    role: "Security Auditor",
    mfaStatus: "Enrolled & Active",
    accountStatus: "Active",
    lastLogin: "2026-09-27 14:45:00",
    avatar: "ER"
  },
  {
    id: "USR-1003",
    name: "Marcus Vance",
    email: "m.vance@iot-gateway.net",
    role: "Gateway Operator",
    mfaStatus: "Enrolled & Active",
    accountStatus: "Active",
    lastLogin: "2026-09-27 12:30:15",
    avatar: "MV"
  },
  {
    id: "USR-1004",
    name: "Sarah Jenkins",
    email: "s.jenkins@iot-security.edu",
    role: "Field Researcher",
    mfaStatus: "Pending Token",
    accountStatus: "Active",
    lastLogin: "2026-09-26 18:22:40",
    avatar: "SJ"
  },
  {
    id: "USR-1005",
    name: "David Chen",
    email: "d.chen@cyber-lab.org",
    role: "System Viewer",
    mfaStatus: "Disabled",
    accountStatus: "Suspended",
    lastLogin: "2026-09-20 09:14:05",
    avatar: "DC"
  }
];

export const INITIAL_LOGS = [
  {
    id: "LOG-9942",
    timestamp: "2026-09-27 15:22:04",
    user: "Dr. Alex Mercer",
    biometric: "PASSED (99.4% Match)",
    token: "PASSED (HMAC-SHA256)",
    mfaResult: "SUCCESS",
    device: "Gateway Master Node",
    ipAddress: "192.168.1.45",
    status: "Success"
  },
  {
    id: "LOG-9941",
    timestamp: "2026-09-27 15:05:18",
    user: "Marcus Vance",
    biometric: "PASSED (98.1% Match)",
    token: "PASSED (HMAC-SHA256)",
    mfaResult: "SUCCESS",
    device: "Gateway Master Node",
    ipAddress: "192.168.1.88",
    status: "Success"
  },
  {
    id: "LOG-9940",
    timestamp: "2026-09-27 14:12:55",
    user: "Unknown Client",
    biometric: "FAILED (No Face Data)",
    token: "FAILED (Expired Token)",
    mfaResult: "REJECTED",
    device: "Gateway External Port",
    ipAddress: "203.0.113.195",
    status: "Failed"
  },
  {
    id: "LOG-9939",
    timestamp: "2026-09-27 13:40:11",
    user: "Prof. Elena Rostova",
    biometric: "PASSED (99.7% Match)",
    token: "PASSED (HMAC-SHA256)",
    mfaResult: "SUCCESS",
    device: "Gateway Master Node",
    ipAddress: "192.168.1.12",
    status: "Success"
  },
  {
    id: "LOG-9938",
    timestamp: "2026-09-27 11:18:02",
    user: "David Chen",
    biometric: "PASSED (97.5% Match)",
    token: "FAILED (Invalid Signature)",
    mfaResult: "REJECTED",
    device: "Gateway Port 8080",
    ipAddress: "198.51.100.42",
    status: "Warning"
  },
  {
    id: "LOG-9937",
    timestamp: "2026-09-27 09:05:30",
    user: "Sarah Jenkins",
    biometric: "PASSED (98.9% Match)",
    token: "PASSED (HMAC-SHA256)",
    mfaResult: "SUCCESS",
    device: "Gateway Node 02",
    ipAddress: "192.168.1.60",
    status: "Success"
  }
];

export const DEFAULT_MFA_POLICY = {
  biometricEnabled: true,
  cryptoTokenEnabled: true,
  sessionDuration: "30 minutes",
  maxAuthAttempts: 3,
  tokenExpiry: "5 minutes",
  encryptionStandard: "AES-256-GCM",
  keyDerivation: "PBKDF2-HMAC-SHA256",
  requireGeoFencing: false,
  autoRevokeOnAnomaly: true
};
