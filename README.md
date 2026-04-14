# 🧠 CodeExplain AI

> Your ultimate pair programming tutor. Understand logic, optimize algorithms, and ship robust code.

CodeExplain AI is a fully responsive, state-of-the-art AI-powered software assistant. It seamlessly integrates a powerful IDE-grade code editor with lightning-fast Large Language Model logic (powered by Groq's Llama-3 architecture) to logically break down, deeply analyze, and optimally refactor any piece of code automatically.

## ✨ Features
- **Integrated IDE**: Outfitted with a high-performance Monaco Editor featuring standard IDE autocomplete and syntax highlighting across 8+ standard programming languages.
- **Premium Glassmorphic UI**: Highly responsive, dynamic user interface built with advanced viewport scaling, modern custom fonts (Outfit & Fira Code), and interactive gradient micro-animations.
- **Deep Cognitive Breakdown**: Forces multi-paragraph, rigorous logic explanations from the backend LLM instead of surface-level hints.
- **Big-O Logic Mapping**: Forces hard mathematical reasoning of asymptotic Time and Space complexities for algorithms.
- **Native Markdown UI Engine**: Automatically intercepts and securely transforms raw LLM Markdown (bullet points, variables, embedded code blocks) into styled UI widgets via `react-markdown`.

## 🛠️ Tech Stack
* **Frontend:** React, TypeScript, Vite, Monaco Editor, React Markdown
* **Backend:** Java 17, Spring Boot 3, Maven, Spring Web, Jackson Databind
* **AI Engine:** Groq API (Llama-3.3-70B-Versatile)

---

## 🚀 Getting Started

### 1. Configure the API Key
You will need a free API key from [Groq](https://console.groq.com/keys) to power the AI engine. 

Navigate to the `backend/` directory and create a file exactly named `.env`.
Inside the file, paste your API key:
```env
GROQ_API_KEY=gsk_your_api_key_here
```

*(Note: This file is intentionally Git-ignored for security and is safely injected into the Spring Environment via `spring-dotenv`.)*

### 2. Start the Spring Boot Backend (Java)
Open a terminal inside the `/backend` directory and run:

**Windows System:**
```bash
.\mvnw spring-boot:run
```
**Mac/Linux:**
```bash
./mvnw spring-boot:run
```
*The Spring API will initialize securely on `http://localhost:8080/` with open CORS enabled for development.*

### 3. Start the React Frontend (Vite)
Open a new terminal inside the `/frontend` directory and install the required modules:

```bash
npm install
npm run dev
```
*The UI will mount instantly on `http://localhost:5173/`.*

---

## 🎨 System Architecture Overview
CodeExplain AI implements a strict **single-page View State machine** pattern. By abandoning standard two-column structures in favor of viewport-width transitions, the UI guarantees that the user has complete visibility over the Code IDE during authoring, and total undistracted visibility over the massively detailed LLM documentation during the AI response cycle.
