# AI Smart Resume Matcher

A full-stack application to optimize resumes using AI.

## Features
- **Resume Parsing**: Upload PDF resumes and extract text.
- **Job Matching**: Compare resumes with Job Descriptions.
- **AI Analysis**: Get scores, suggestions, and missing keywords.
- **Mock Interview**: Generate interview questions based on resume content.

## Tech Stack
- **Frontend**: Next.js, Tailwind CSS
- **Backend**: Python Flask, PDFMiner, OpenAI (Mocked)
- **Database**: MongoDB
- **DevOps**: Docker, Docker Compose

## Getting Started

### Prerequisites
- Docker & Docker Compose
- Node.js (Optional, for local dev)
- Python (Optional, for local dev)

### Run with Docker

1. Set your OpenAI API Key (Optional, currently mocked):
   Open `docker-compose.yml` and update `OPENAI_API_KEY`.

2. Build and Run:
   ```bash
   docker-compose up --build
   ```

3. Open your browser:
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - Backend API: [http://localhost:5000](http://localhost:5000)

### Manual Setup

#### Backend
```bash
cd backend
pip install -r requirements.txt
python app.py
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```
