# ⚡ EnergyGrid Data Aggregator Client

## 📌 Overview
This project is a client application built to integrate with the **EnergyGrid Mock API**.  
It fetches real-time telemetry data from **500 solar inverter devices** while handling strict API constraints like rate limiting, batch processing, and cryptographic authentication.

---

## 🎯 Assignment Objective
Build a robust client application that:

- Generates 500 device serial numbers
- Fetches device telemetry from EnergyGrid API
- Handles strict **1 request per second** rate limit
- Sends requests in batches of **maximum 10 devices**
- Implements **MD5 signature authentication**
- Aggregates results into a single report
- Handles API failures and retries gracefully

---

## 🛠️ Tech Stack
- **Node.js**
- **Axios**
- **Crypto (MD5 Signature Generation)**

---

## 📂 Project Structure
energygrid-client/
├── index.js # Main controller
├── apiClient.js # API request + retry logic
├── batchManager.js # Batch splitting logic
├── rateLimiter.js # Throttling logic
├── utils.js # Signature + SN generator
├── package.json
└── README.md


---

## 🚀 Setup Instructions

### Step 1: Clone Repository
git clone <your-repo-link>
cd energygrid-client


---

### Step 2: Install Dependencies
npm install


---

### Step 3: Start Mock API Server

Navigate to mock server folder and run:

npm install
npm start


Expected Output:
⚡ EnergyGrid Mock API running on port 3000
Constraints: 1 req/sec, Max 10 items/batch


---

### Step 4: Run Aggregator Client

node index.js


---

## 📡 API Details

### Endpoint
POST http://localhost:3000/device/real/query


---

### Request Headers
timestamp: Current time in milliseconds
signature: MD5(URL + Token + timestamp)


---

### Authentication Token
interview_token_123


---

### Request Body Example
```json
{
  "sn_list": ["SN-000", "SN-001"]
}
Response Example
{
  "data": [
    {
      "sn": "SN-000",
      "power": "3.45 kW",
      "status": "Online",
      "last_updated": "timestamp"
    }
  ]
}
⚙️ Implementation Approach
1️⃣ Serial Number Generation
The application generates 500 serial numbers:

SN-000 → SN-499
2️⃣ Batch Processing
Since API allows only 10 devices per request, the system splits devices into:

50 batches
3️⃣ Rate Limiting
To respect API rules:

Only 1 request per second is sent

Implemented using async delay mechanism

4️⃣ Signature Authentication
Each request generates:

signature = MD5(URL + Token + Timestamp)
This ensures request authenticity.

5️⃣ Retry Mechanism
The system retries failed requests in case of:

HTTP 429 (Rate Limit Exceeded)

Network Failures

Temporary API Errors

6️⃣ Result Aggregation
All batch responses are merged into a single dataset containing telemetry for all devices.

⏱️ Performance
Total Requests: 50

Rate Limit: 1 request/sec

Total Runtime: ~50 seconds

📊 Output
After execution, application prints:

Total devices processed

Aggregated telemetry JSON data

✅ Features
✔ Batching for optimized throughput
✔ Strict rate limit handling
✔ MD5 signature security
✔ Retry & fault tolerance
✔ Modular and scalable design
✔ Clean and readable code

⚠️ Assumptions
Mock server runs locally on port 3000

Serial numbers are sequential

API latency is consistent

🔧 Future Improvements
Exponential backoff retry strategy

Parallel queue processing

Persistent storage (Database)

Progress dashboard

Unit testing support

Docker containerization

