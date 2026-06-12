<div align="center">

# 🤖 Autonomous Multi-Agent System
### For Verified Code Generation

[![React](https://img.shields.io/badge/Frontend-React.js-61DAFB?style=for-the-badge&logo=react&logoColor=black)](#)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](#)
[![Groq](https://img.shields.io/badge/AI_Engine-Groq_LPU-f37b60?style=for-the-badge)](#)
[![Llama](https://img.shields.io/badge/Model-Llama_3.3_70B-0466c8?style=for-the-badge)](#)

*A high-speed, self-correcting AI engineering workspace that catches its own bugs before they reach production.*

</div>

---

## 📖 Table of Contents
- [About the Project](#-about-the-project)
- [System Architecture](#-system-architecture)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Usage Workflow](#-usage-workflow)

---

## 🚀 About the Project

Standard Large Language Models (LLMs) frequently suffer from hallucination, omitted edge cases, and lazy coding practices. This project solves the "first-draft problem" by deploying an **Autonomous Multi-Agent Reflection Loop**. 

Instead of a single AI trying to write perfect code on the first attempt, this system isolates responsibilities into two distinct AI personas with conflicting directives. Powered by **Meta's Llama-3.3-70B** running on **Groq's ultra-low latency LPU infrastructure**, the agents debate, critique, and revise code autonomously until it passes strict enterprise-grade standards.

---

## 🧠 Agent Architecture

### The Coder (Speed & Logic)
- Ingests the user prompt.
- Generates a functional codebase.
- Focuses purely on solving the logical requirements.
- Optimized for speed and implementation accuracy.

### The Reviewer (Safety & Standards)
Acts as a strict Senior QA Engineer.

Responsibilities:
- Detects missing exception handling (`try-except`).
- Identifies structural flaws.
- Finds edge-case vulnerabilities.
- Verifies imports and dependencies.
- Enforces production-grade coding standards.

### The Reflection Layer
If the Reviewer discovers issues:

1. Reviewer raises a **CRITIQUE** flag.
2. Feedback is sent back to the Coder.
3. Coder rewrites the flawed sections.
4. Updated code is reviewed again.

This loop continues until all issues are resolved.

### Termination Condition
The execution loop exits only when the Reviewer emits a:

```text
PASSED
```

token, indicating that the code satisfies all quality checks.

The finalized, battle-tested code is then returned to the React UI.

---

# ✨ Key Features

## 🛡️ Self-Correcting Execution
Code is automatically audited and patched before being presented to the user.

## ⚡ Ultra-Fast Inference
Powered by Groq LPUs, enabling high-speed processing of complex multi-turn agent interactions.

## 👁️ Transparent Telemetry
A split-pane terminal interface displays real-time communication between agents, allowing users to observe the reasoning process.

## 🧱 Production Guardrails
The Reviewer enforces:

- Input validation
- Proper exception handling
- Logging standards
- Network timeout handling
- Defensive programming principles

---

# 💻 Tech Stack

## Frontend (UI/UX Layer)

### React.js
Component-based architecture handling complex asynchronous workflows and loading states.

### Tailwind CSS
Utility-first styling framework providing:

- Responsive layouts
- Dark mode support
- Modern terminal aesthetics

### React Syntax Highlighter
Displays generated code with VS Code-style syntax highlighting.

---

## Backend (Orchestration Layer)

### FastAPI
High-performance asynchronous Python framework responsible for:

- API endpoints
- Agent orchestration
- Communication between frontend and inference engine

### Uvicorn
Lightweight ASGI server used for local development and deployment.

---

## AI Inference Engine

### Groq Cloud API
Provides ultra-fast inference performance necessary for real-time agent loops.

### Llama-3.3-70B-Versatile
Meta's flagship open-source large language model powering:

- Code generation
- QA reasoning
- Self-reflection cycles

---

# 🛠️ Getting Started

## Prerequisites

- Node.js (v16+)
- Python (3.10+)
- Groq API Key

---

## 1️⃣ Initialize the Backend

Navigate to the backend directory:

```bash
cd backend
python -m venv venv
```

### Activate Virtual Environment

#### Windows

```bash
.\venv\Scripts\activate
```

#### macOS / Linux

```bash
source venv/bin/activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

### Configure Environment Variables

Create a `.env` file inside the backend directory:

```env
GROQ_API_KEY=gsk_your_api_key_here
```

### Start Backend Server

```bash
python app.py
```

---

## 2️⃣ Initialize the Frontend

Open a new terminal window:

```bash
cd frontend
npm install
npm start
```

The application will launch automatically at:

```text
http://localhost:3000
```

---

# 🎯 Usage Workflow

### Step 1: Define a Task

Enter an engineering task in the prompt panel.

Example:

```text
Write a Python script using requests and BeautifulSoup to extract the current NAV from a generic financial web page table. Ensure it handles network timeouts and missing HTML elements gracefully.
```

### Step 2: Deploy the Agentic System

Click:

```text
Deploy Agentic System
```

### Step 3: Observe the Agent Loop

Watch the **Agent Workspace Execution Logs** as:

1. The Coder generates code.
2. The Reviewer analyzes it.
3. Critiques are issued if necessary.
4. The Coder revises the implementation.
5. The Reviewer validates the revision.

### Step 4: Retrieve Final Output

Once the Reviewer emits:

```text
PASSED
```

the final verified codebase appears in the output panel and can be copied directly into your project.

---

# 🚀 System Flow

```text
User Prompt
     │
     ▼
 ┌─────────┐
 │ Coder   │
 └────┬────┘
      │
      ▼
 ┌─────────┐
 │Reviewer │
 └────┬────┘
      │
      ├── PASSED ─────────► Deliver Code
      │
      ▼
  CRITIQUE
      │
      ▼
 Reflection
      │
      ▼
 Rewrite Code
      │
      └──────────────► Reviewer
```


