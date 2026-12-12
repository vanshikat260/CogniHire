# CogniHire
# CogniHire

A hiring assessment platform that evaluates how candidates work with an AI assistant, not only whether their final answer is correct. CogniHire records a candidate's chat session with an LLM, scores the conversation against four cognitive KPIs, and presents recruiters with a ranked, explainable view of each candidate.

This project was built as a final-year B.Tech capstone (Predictive Talent Engine) at Manipal University Jaipur. It is a working prototype at mid-term checkpoint stage, not a production system.

## Table of Contents

1. Overview
2. Key Features
3. How Scoring Works
4. Tech Stack
5. Architecture
6. Getting Started
7. Configuration
8. Project Structure
9. Usage
10. Limitations
11. Future Scope
12. Contributing
13. License
14. Author

## Overview

Traditional screening looks at output: did the candidate reach the right answer? In a world where candidates routinely use AI tools, that signal alone says little about their reasoning. CogniHire's premise is that the way a person interacts with an AI assistant, including how precisely they ask, how they follow up, and how independently they think, carries information that output-only screening misses.

Candidates complete tasks while chatting with an LLM. Recruiters then review KPI scores computed from that conversation.

## Key Features

- Candidate workspace with an AI chat interface for completing assessment tasks
- Automated scoring of each chat session against four KPIs
- Weighted composite score for ranking candidates
- Recruiter dashboard for reviewing and comparing candidates
- Token-based authentication using JWT
- Persistent storage of sessions, messages, and scores in PostgreSQL

## How Scoring Works

Each session is scored on four KPIs and combined into a weighted composite.

| KPI | Weight | What it captures |
|---|---|---|
| Cognitive Independence | 35% | How much the candidate reasons for themselves rather than delegating the thinking to the AI |
| Query Specificity | 25% | How precise and well-scoped the candidate's questions are |
| Follow-up Depth | 20% | Whether the candidate builds on and probes previous answers |
| Domain Diversity | 20% | Breadth of concepts and areas the candidate draws on |

Composite score = 0.35 x Cognitive Independence + 0.25 x Query Specificity + 0.20 x Follow-up Depth + 0.20 x Domain Diversity

Notes on the weights:

- Cognitive Independence is weighted highest because it is the most direct proxy for the platform's central question.
- Query Specificity is a strong secondary indicator of the same underlying trait.
- Follow-up Depth and Domain Diversity are weighted lower because they are more dependent on the nature of the task.
- The weights are a design decision and have not been empirically derived from hiring outcomes. See Limitations.

Important: all KPIs are derived from the content of the chat only. The system does not use browser telemetry or passive behavioral signals such as tab-switch frequency.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React |
| Backend | FastAPI (Python) |
| Database | PostgreSQL |
| Authentication | JWT |
| LLM | Groq API, llama-3.3-70b-versatile |

## Architecture

```
Browser (candidate or recruiter)
        |
        v
React frontend
        |
        v
FastAPI backend  ----->  Groq API (chat responses and KPI signal scoring)
        |
        v
PostgreSQL (users, sessions, messages, scores)
```

## Getting Started

### Prerequisites

- Python 3.10 or newer
- Node.js 18 or newer
- PostgreSQL 14 or newer
- A Groq API key

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/cognihire.git
cd cognihire
```

### 2. Set up the database

Create a PostgreSQL database and note its connection string.

```bash
createdb cognihire
```

### 3. Set up the backend

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# macOS / Linux
source venv/bin/activate

pip install -r requirements.txt
```

Create a `.env` file in the backend directory (see Configuration), then start the server:

```bash
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`, and interactive API docs at `http://localhost:8000/docs`.

### 4. Set up the frontend

```bash
cd frontend
npm install
npm start
```

The app will be available at `http://localhost:3000`.

Adjust the directory names and commands above to match your actual folder layout and entry points.

## Configuration

Create a `.env` file in the backend directory. Never commit this file.

```
DATABASE_URL=postgresql://user:password@localhost:5432/cognihire
GROQ_API_KEY=your_groq_api_key
JWT_SECRET=a_long_random_secret
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
```

Add `.env` to your `.gitignore` so credentials are never pushed to GitHub.

## Project Structure

```
cognihire/
  backend/
    main.py
    requirements.txt
    ...
  frontend/
    package.json
    src/
    ...
  docs/
  README.md
  .gitignore
```

Update this tree to reflect the real layout of the repository.

## Usage

1. Register or log in. Roles are separated into candidate and recruiter.
2. As a candidate, open an assigned task and work through it using the AI chat.
3. When the session ends, the backend analyzes the conversation and computes the four KPI scores.
4. As a recruiter, open the dashboard to view each candidate's KPI breakdown and composite score.

## Limitations

- This is a prototype at mid-term checkpoint scope, not a production-ready system.
- KPI scoring is based on chat content only. No browser telemetry is collected.
- The KPI weights are design choices and have not been validated against real hiring outcomes.
- The scoring has not been validated against human reviewers at scale. Agreement with human judgment is a planned evaluation, not an established result.
- No claims are made about improvements in hiring quality or screening time. Any such figures would require measured data.
- Scoring relies on an LLM, so results may vary between runs and are subject to the model's own biases.
- Candidate conversations are sensitive data. Any real deployment would need informed consent, a data retention policy, and a bias and fairness review.
- Free-tier hosting for demos may have limits. For example, some free managed PostgreSQL tiers expire or spin down when idle.

## Future Scope

- Validate KPI scores against independent human reviewers using rank correlation
- Compare process-based ranking with an output-only baseline to measure added information
- Derive KPI weights through a structured method such as the Analytic Hierarchy Process, and run sensitivity analysis on them
- Add passive behavioral signals as an optional, consent-based extension
- Improve explainability of each score for recruiters
- Add audit logging and data retention controls

## Contributing

This is an academic project, but suggestions are welcome. To contribute:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Describe your change"`
4. Push the branch: `git push origin feature/your-feature`
5. Open a pull request

## License

Choose a license before publishing. MIT is a common choice for academic projects. If you pick MIT, add a `LICENSE` file and replace this section with:

Distributed under the MIT License. See `LICENSE` for details.

## Author

Vanshika
B.Tech, Computer Science and Engineering (AIML), Manipal University Jaipur
