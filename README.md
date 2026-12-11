# IoT MFA Gateway

**Multifactor Authentication Protocol for IoT Gateway using Biometric Authentication and Cryptographic Tokens**

An academic research project demonstrating secure IoT gateway access using a two-factor authentication protocol — facial biometric verification combined with HMAC-SHA256 cryptographic token (TOTP).

---

## Live Demo

> Clone the repo and run locally following the steps below.

---

## Screenshots

| Landing Page | MFA Hub | Biometric Verification |
|---|---|---|
| Professional landing with auth flow diagram | Step-by-step MFA pipeline | Live webcam face scan |

| Token Verification | Admin Dashboard | IoT Devices |
|---|---|---|
| Real-time TOTP generator | Charts, logs, user management | Live device monitoring grid |

---

## Features

- **Biometric Authentication** — Real-time facial vector extraction using the browser's webcam. SHA-256 hash of the facial signature is stored in MongoDB Atlas.
- **Cryptographic Token (TOTP)** — HMAC-SHA256 time-based one-time password per RFC 6238, rotating every 30 seconds.
- **Dual-Factor Gate** — Both factors must pass before gateway access is granted.
- **Admin Dashboard** — Charts, user management, authentication logs, MFA policy configuration.
- **IoT Device Monitoring** — Live sensor readings, actuator control, camera nodes.
- **Security Hardened Backend** — Helmet headers, rate limiting, bcrypt passwords, JWT sessions, input validation, account lockout.
- **Full Audit Trail** — Every authentication attempt logged with timestamp, IP, biometric result, token result, and MFA outcome.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS, Chart.js |
| Backend | Node.js, Express 5 |
| Database | MongoDB Atlas (Mongoose) |
| Cryptography | Web Crypto API, HMAC-SHA256, SHA-256, RFC 6238 TOTP |
| Security | Helmet, express-rate-limit, bcryptjs, jsonwebtoken, express-validator |

---

## Prerequisites

Make sure you have the following installed on your system before proceeding:

| Tool | Minimum Version | Download |
|---|---|---|
| Node.js | v18 or higher | https://nodejs.org |
| npm | v9 or higher | Comes with Node.js |
| Git | Any recent version | https://git-scm.com |
| Modern Browser | Chrome / Edge / Firefox | For webcam access |

To check if Node.js and npm are installed, open a terminal and run:

```bash
node --version
npm --version
```

---

## Installation & Setup

### Step 1 — Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/pnavaneethreddy/IOT-MFA.git
```

Then navigate into the project folder:

```bash
cd IOT-MFA
```

---

### Step 2 — Install Dependencies

Install all required packages with a single command:

```bash
npm install
```

This installs both frontend and backend dependencies listed in `package.json`.

---

### Step 3 — Configure Environment Variables

The project needs a `.env` file for the backend server. A template is already provided.

Copy the example file:

```bash
# On Windows (Command Prompt)
copy .env.example .env

# On Windows (PowerShell)
Copy-Item .env.example .env

# On Mac / Linux
cp .env.example .env
```

Now open the `.env` file in any text editor and fill in the values:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=any_long_random_secret_string_here
```

**Getting a MongoDB URI (free):**

1. Go to https://www.mongodb.com/atlas
2. Create a free account and a free **M0 cluster**
3. Click **Connect** → **Drivers** → copy the connection string
4. Replace `<password>` in the string with your database user password
5. Paste the full string as `MONGODB_URI` in your `.env` file
6. In Atlas → **Network Access** → Add your IP address (or `0.0.0.0/0` for development)

> **Note:** If you skip the MongoDB setup, the app still works fully using an in-memory fallback store. Data will reset when the server restarts.

**JWT Secret:**

Set `JWT_SECRET` to any long random string, for example:

```
JWT_SECRET=mySuperSecretKey2026ChangeThisInProduction
```

---

### Step 4 — Run the Application

The project has two parts that need to run simultaneously — the **backend API server** and the **frontend dev server**. Open **two separate terminals**.

**Terminal 1 — Start the Backend API:**

```bash
node server/index.js
```

You should see:

```
🚀 IoT MFA Gateway API running on http://localhost:5000
🔒 Security: Helmet | Rate limiting | bcrypt | JWT | Input validation
✅ Connected to MongoDB Atlas
```

**Terminal 2 — Start the Frontend:**

```bash
npm run dev
```

You should see:

```
VITE ready in XXX ms
➜  Local:   http://localhost:5173/
```

---

### Step 5 — Open in Browser

Go to: **http://localhost:5173**

The application will load with the landing page.

---

## Demo Credentials

Use these pre-seeded accounts to log in and test the full MFA flow:

| Role | Email | Password |
|---|---|---|
| Administrator | `a.mercer@iot-security.edu` | `AdminPass2026!` |
| Gateway Operator | `m.vance@iot-gateway.net` | `OperatorPass2026!` |

> On first run with MongoDB connected, these accounts are seeded automatically with hashed passwords.

---

## How to Use

### Full Authentication Flow

1. Open the app → click **Get Started** or **Login**
2. Enter the demo credentials → click **Login**
3. You are taken to the **MFA Hub** — two steps must be completed
4. Click **Start Biometric** → allow camera access when prompted → click **Scan Face**
5. Once biometric passes → click **Continue to Token Authentication**
6. The TOTP token is displayed — click **Auto-fill** → click **Verify Token**
7. Click **Access IoT Gateway** → you are now inside the secure dashboard

### Simulation Mode (no webcam needed)

On the MFA Hub page, use the **Simulation Controls** at the bottom:

- **Simulate Success** — instantly marks both factors as verified
- **Simulate Failure** — simulates a token failure scenario
- **Reset** — clears all MFA state to start fresh

### Switching Between User and Admin View

In the top navigation bar, click **Switch to Admin View** to access:
- Admin Dashboard with charts
- User Management table
- Authentication Logs
- MFA Policy configuration

---

## Project Structure

```
IOT-MFA/
│
├── server/                     # Express backend
│   ├── index.js                # Main server — routes, middleware, auth logic
│   └── models/
│       ├── User.js             # Mongoose User model
│       ├── SecurityLog.js      # Mongoose SecurityLog model
│       └── Policy.js           # Mongoose Policy model
│
├── src/                        # React frontend
│   ├── App.jsx                 # Root component — routing, global state
│   ├── api/
│   │   └── client.js           # HTTP client — all API calls
│   ├── utils/
│   │   └── crypto.js           # Web Crypto API — SHA-256, TOTP, face detection
│   ├── data/
│   │   └── mockData.js         # Initial seed data for devices, users, logs
│   └── components/
│       ├── common/             # Navbar, Sidebar, QuickNavToolbar
│       └── screens/            # All 17 application screens
│
├── class-diagram.html          # UML class diagram — open in browser
├── .env.example                # Environment variable template
├── package.json                # Dependencies and scripts
├── tailwind.config.js          # Tailwind CSS configuration
└── vite.config.js              # Vite build configuration
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start frontend development server |
| `npm run build` | Build frontend for production |
| `npm run preview` | Preview the production build |
| `node server/index.js` | Start the backend API server |

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Server health check |
| POST | `/api/register` | Register a new user |
| POST | `/api/login` | Login and receive JWT token |
| POST | `/api/enroll-biometric` | Store biometric hash for a user |
| POST | `/api/verify-biometric` | Verify live face against enrolled hash |
| GET | `/api/users` | Get all users |
| GET | `/api/logs` | Get authentication logs |
| POST | `/api/logs` | Create a new log entry |

---

## Security Features

| Feature | Implementation |
|---|---|
| HTTP Security Headers | Helmet.js |
| Rate Limiting | 200 req/15min global, 20 req/15min on auth routes |
| Password Hashing | bcryptjs (cost factor 12) |
| Session Tokens | JWT (HS256, 30 min expiry) |
| Input Validation | express-validator on all routes |
| Account Lockout | 5 failed attempts = 15 min lockout |
| Sensitive Field Protection | `select: false` on passwordHash, biometricHash, totpSecret |
| CORS | Whitelist — localhost:5173 and localhost:4173 only |
| Biometric Privacy | Raw facial data never stored — only SHA-256 hash |

---

## Class Diagram

Open `class-diagram.html` in any browser to view the full UML class diagram covering all models, services, components, and their relationships.

```bash
# On Windows
start class-diagram.html

# On Mac
open class-diagram.html
```

---

## Troubleshooting

**Camera not working during biometric scan**
- Make sure you are using Chrome, Edge, or Firefox
- The app must be served over `localhost` (not a file path) for camera access
- Allow camera permissions when the browser asks

**MongoDB not connecting**
- The app falls back to memory store automatically — it will still work
- To fix: whitelist your IP in MongoDB Atlas → Network Access

**Port already in use**
- If port 5173 is taken, Vite will auto-use 5174
- If port 5000 is taken, change `PORT=5001` in your `.env` file

**Token verification failing**
- Use the **Auto-fill** button on the token screen — it copies the current live token
- Make sure your system clock is accurate (TOTP is time-based)

---

## Author

**P. Navaneeth Reddy**
Academic Research Project — IoT Security
