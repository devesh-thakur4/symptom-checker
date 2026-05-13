# 🏥 MediScan AI — AI-Powered Symptom Checker

An AI-powered healthcare web application where users can enter their symptoms and receive an AI-generated health analysis. Built as a college major project.

> ⚠️ **Disclaimer:** This application is for educational purposes only and does not provide medical diagnosis. Always consult a qualified healthcare professional.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js + Vite + Tailwind CSS |
| Backend | Node.js + Express.js |
| Database | Supabase (PostgreSQL) |
| AI | Ollama (local LLM) |

---

## 📁 Project Structure

```
symptom-checker/
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Route pages
│   │   ├── services/        # API service layer
│   │   ├── App.jsx          # Root component
│   │   └── main.jsx         # Entry point
│   └── package.json
├── server/                  # Express backend
│   ├── config/              # Supabase config
│   ├── controllers/         # Request handlers
│   ├── routes/              # API routes
│   ├── services/            # Business logic
│   ├── server.js            # Entry point
│   └── package.json
└── README.md
```

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v18+)
- npm
- [Ollama](https://ollama.com/) installed and running

### 1. Clone & Install

```bash
# Install server dependencies
cd symptom-checker/server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure Environment

**Server** (`server/.env`):
```env
PORT=5000
OLLAMA_API_URL=http://localhost:11434
OLLAMA_MODEL=llama3.2
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_key
```

### 3. Start Ollama

```bash
ollama serve
ollama pull llama3.2
```

### 4. (Optional) Set Up Supabase

Create a table in Supabase:

```sql
CREATE TABLE symptom_checks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  symptoms TEXT NOT NULL,
  age INTEGER NOT NULL,
  gender TEXT NOT NULL,
  analysis JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

> The app works without Supabase using in-memory storage.

### 5. Run the Application

```bash
# Terminal 1 - Start backend
cd server
npm run dev

# Terminal 2 - Start frontend
cd client
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|---------|-------------|
| POST | `/api/analyze` | Submit symptoms for AI analysis |
| GET | `/api/history` | Get all previous checks |
| GET | `/api/history/:id` | Get a single check by ID |

---

## 👤 User Flow

1. User opens the app
2. Enters symptoms, age, and gender
3. Clicks "Analyze Symptoms"
4. AI processes and returns structured analysis
5. Results displayed in cards (conditions, severity, recommendations)
6. Data saved for future reference
7. User can view past analyses in History page
