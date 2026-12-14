
# DevStart

**An AI-Assisted First-Run Setup Diagnosis and Recovery Assistant for Student Software Projects**

![React](https://img.shields.io/badge/React-18-blue)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-green)
![Express](https://img.shields.io/badge/Express-4-black)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green)
![Google Gemini](https://img.shields.io/badge/AI-Google%20Gemini-blue)
![Tests](https://img.shields.io/badge/Tests-85%20Passed-brightgreen)
![Accuracy](https://img.shields.io/badge/Fixture%20Accuracy-100%25-brightgreen)

## Overview

DevStart is an AI-assisted web application designed to help students diagnose and resolve common first-run setup failures in Node.js, Express and React projects.

It combines project-specific setup checklists, environment validation, rule-based error classification and optional AI-generated explanations to provide evidence-based recovery guidance.

Unlike a conventional AI chatbot, DevStart uses a structured diagnosis pipeline with secret redaction, confidence indicators, evidence verification and AI response validation.

The application does not execute recovery commands or modify project files.

## Key Features

- Public GitHub repository integration.
- Configuration file-based project import.
- Automatic project requirement identification.
- Interactive setup checklist.
- Node.js and npm environment validation.
- Rule-based error diagnosis with 17 default rules.
- Sensitive information masking.
- AI-assisted error explanation using Google Gemini.
- Evidence highlighting and confidence indicators.
- AI quotation verification.
- Unsafe command filtering.
- Graceful fallback when AI services are unavailable.
- Diagnosis history and statistics.
- User feedback collection.
- Project profile and diagnosis rule administration.

## System Architecture

![System Architecture](docs/figures/fig2_1_architecture.png)

DevStart follows a three-tier architecture consisting of a React frontend, an Express backend and a MongoDB database.

```mermaid
flowchart TD
    A[React Frontend] --> B[Express REST API]
    B --> C[Project Profile Service]
    B --> D[Diagnosis Service]
    C --> E[GitHub API]
    C --> F[(MongoDB)]
    D --> G[Secret Redaction]
    G --> H[Environment Validation]
    H --> I[Rule Engine]
    I --> J{AI Available?}
    J -->|Yes| K[Google Gemini API]
    K --> L[AI Response Validation]
    J -->|No| M[Diagnosis Result]
    L --> M
    M --> F
    M --> A
```

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React 18, Vite |
| Routing | React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| AI Integration | Google Gemini API |
| Testing | Jest, Supertest |
| Version Control | Git, GitHub |
| Development Environment | Ubuntu Linux |

## Supported Error Categories

| Category | Description |
|---|---|
| DEPENDENCY | Missing packages and dependency installation failures |
| NODE_VERSION | Missing or incompatible Node.js runtime |
| ENV_CONFIG | Missing or invalid environment configuration |
| DATABASE | Database connectivity and supported configuration failures |
| PORT | Port already in use |

Errors outside supported categories are reported as unrecognised. Logs without sufficient error evidence are reported as insufficient.

## Project Structure

```text
DevStart/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── services/
│   │   ├── rules/
│   │   ├── app.js
│   │   ├── config.js
│   │   └── index.js
│   ├── fixtures/
│   ├── scripts/
│   ├── .env.example
│   └── package.json
├── samples/
│   └── notes-app/
├── docs/
│   ├── figures/
│   └── _build/
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- MongoDB
- Git
- Google Gemini API key (optional)

### 1. Clone the Repository

```bash
git clone https://github.com/MANOJ-62/DevStart.git
cd DevStart
```

### 2. Configure the Backend

```bash
cd server
npm install
cp .env.example .env
```

Configure the `.env` file:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/devstart

GEMINI_API_KEY=
GEMINI_MODEL=gemini-3.5-flash-lite
AI_TIMEOUT_MS=30000

CLIENT_ORIGIN=http://localhost:5173
MAX_LOG_CHARS=20000
```

Obtain a Gemini API key from [Google AI Studio](https://aistudio.google.com/).

Leave `GEMINI_API_KEY` empty to use rules-only mode. The configured Gemini model must be available to your API account.

**Never commit the actual `.env` file or API credentials.**

### 3. Start MongoDB

For a systemd-based Linux installation:

```bash
sudo systemctl start mongod
```

### 4. Start the Backend

From the server directory:

```bash
npm run dev
```

The default diagnosis rules are seeded automatically if the rule collection is empty.

To explicitly reset the rules to their defaults:

```bash
npm run seed:rules
```

Note: Resetting rules replaces existing rules.

Backend URL:

http://localhost:5000

Health check:

```bash
curl http://localhost:5000/api/health
```

### 5. Start the Frontend

Open another terminal from the project root:

```bash
cd client
npm install
npm run dev
```

Application URL:

http://localhost:5173

## Application Workflow

1. Select or import a project profile.
2. Review the detected project requirements.
3. Complete the setup checklist.
4. Provide Node.js, npm and dependency information.
5. Paste the terminal error log.
6. Run the diagnosis.
7. Review the evidence, explanation and recovery suggestions.
8. Submit optional feedback.

## Diagnosis Pipeline

```mermaid
flowchart TD
    A[User Error Log] --> B[Limit Log Size]
    B --> C[Redact Sensitive Information]
    C --> D[Check Environment]
    D --> E[Match Diagnosis Rules]
    E --> F[Extract Error Evidence]
    F --> G{AI Enabled and Evidence Available?}
    G -->|Yes| H[Generate AI Explanation]
    H --> I[Validate AI Response]
    I --> J[Generate Diagnosis Result]
    G -->|No| J
    J --> K[Save Diagnosis]
    K --> L[Display Result]
```

## REST API Endpoints

All endpoints are prefixed with `/api`.

| Method | Endpoint | Description |
|---|---|---|
| GET | /health | Application health status |
| GET | /profiles | Retrieve project profiles |
| POST | /profiles/github | Import a GitHub project |
| POST | /profiles/upload | Import configuration files |
| PUT | /profiles/:id | Update project profile |
| DELETE | /profiles/:id | Delete project profile |
| POST | /precheck | Validate setup environment |
| POST | /diagnose | Diagnose an error log |
| GET | /diagnoses | Retrieve diagnosis history |
| GET | /diagnoses/stats | Retrieve diagnosis statistics |
| POST | /diagnoses/:id/feedback | Submit feedback |
| GET | /rules | Retrieve diagnosis rules |
| POST | /rules | Create a diagnosis rule |
| PATCH | /rules/:id | Enable or disable a rule |
| DELETE | /rules/:id | Delete a diagnosis rule |

## Security and Privacy

DevStart implements several protective mechanisms:

- Sensitive information redaction before AI processing.
- Server-side API credential management.
- Configurable maximum log size.
- AI quotation verification against available evidence.
- Filtering of supported unsafe command patterns.
- Read-only GitHub configuration file retrieval.
- No automatic execution of suggested recovery commands.
- Rule-based fallback when the AI service fails.

These protections are best-effort mechanisms and do not guarantee complete detection of every sensitive value or unsafe instruction.

Users should avoid submitting confidential information or real credentials.

## Testing

### Automated Tests

```bash
cd server
npm test
```

Verified results:

| Metric | Result |
|---|---:|
| Test suites | 6 |
| Passed test suites | 6 |
| Total tests | 85 |
| Passed tests | 85 |
| Failed tests | 0 |

### Fixture-Based Evaluation

```bash
npm run evaluate
```

| Category | Fixtures | Correct | Accuracy |
|---|---:|---:|---:|
| DATABASE | 5 | 5 | 100% |
| DEPENDENCY | 4 | 4 | 100% |
| ENV_CONFIG | 2 | 2 | 100% |
| NODE_VERSION | 5 | 5 | 100% |
| PORT | 2 | 2 | 100% |
| NONE | 2 | 2 | 100% |
| INSUFFICIENT | 1 | 1 | 100% |
| **Overall** | **21** | **21** | **100%** |

These results were verified in the local Ubuntu development environment using Node.js 22.22.1.

The reported accuracy applies only to the prepared fixture dataset and does not establish general accuracy on unseen real-world error logs.

### Manual Testing

Verified application scenarios include:

- Public GitHub repository import.
- Project requirement extraction.
- Missing dependency diagnosis.
- Node.js version mismatch detection.
- Unrecognised error handling.
- Insufficient information handling.
- Live Gemini API integration.
- AI service failure fallback.
- Diagnosis history and feedback.

## Sample Project

A separate sample Notes API repository is available for testing DevStart.

[DevStart Sample Notes App](https://github.com/MANOJ-62/devstart-sample-notes-app)

The sample project provides controlled setup failure scenarios for evaluating diagnosis and recovery guidance.

## Documentation

The `docs` directory contains system design and academic documentation resources, including:

- System architecture
- Level 0 and Level 1 DFDs
- Use case diagram
- Class diagram
- Sequence diagram
- Activity diagram
- ER diagram
- Application wireframes
- Academic report generation resources

## Current Limitations

- Limited to supported Node.js, Express and React project configurations.
- GitHub import currently targets public repositories.
- Environment checks depend on user-provided information.
- AI explanations may contain inaccurate recovery suggestions.
- No independent held-out evaluation dataset yet.
- No user authentication or administrative access control.
- Not intended for public production deployment in its current form.

## Roadmap

- [x] Project profile management
- [x] GitHub repository integration
- [x] Environment validation
- [x] Rule-based diagnosis engine
- [x] Sensitive information masking
- [x] Gemini AI integration
- [x] AI response validation
- [x] Diagnosis history and feedback
- [x] Automated backend testing
- [x] Initial fixture evaluation
- [ ] Independent error-log evaluation
- [ ] Outbound AI payload security verification
- [ ] Performance benchmarking
- [ ] Student usability evaluation
- [ ] Rules-only and AI-assisted baseline comparison
- [ ] Authentication and access control
- [ ] Expanded integration and frontend testing

## Author

**Manoj R**

MCA Academic Project

- [GitHub](https://github.com/MANOJ-62)
- [LinkedIn](https://www.linkedin.com/in/mrmanoj/)
- [Portfolio](https://mrmanoj.in/)

## Project Status

Mid-term implementation and initial evaluation completed.

Further development, security verification and independent evaluation are planned for the final academic submission.

---

Developed as an MCA academic project to simplify first-run software setup diagnosis through rule-based analysis and responsible AI assistance.
