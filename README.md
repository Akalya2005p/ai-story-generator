# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



AI Story Generator

An immersive Generative AI web application that creates cinematic stories, emotional dialogues, and voice narration using modern AI technologies.

✨ Features
🎭 AI Story Generation

Generate unique stories using:

Genre selection
Mood selection
Character input
Multi-language support
🌍 Multi-language Stories

Supports:

English
Tamil
Hindi
Japanese
⌨️ Typewriter Animation

Stories appear with a live typing effect like ChatGPT.

🔊 AI Voice Narration

Built-in voice narration using browser Speech Synthesis API.

Features:

Listen story
Pause narration
Resume narration
Stop narration
Voice selection
Speed control
🎬 Scene-Based Storytelling

Stories are divided into cinematic scenes for better storytelling experience.

💎 Modern UI/UX
Glassmorphism design
Gradient effects
Glow animations
Responsive layout
Smooth transitions
🛠 Tech Stack
Frontend
React
Vite
CSS3
AI Integration
OpenRouter API
GPT Models
Voice Narration
Browser Speech Synthesis API
📂 Folder Structure
src/
│
├── components/
│   ├── StoryForm.jsx
│   ├── StoryOutput.jsx
│   ├── Navbar.jsx
│
├── pages/
│   ├── Home.jsx
│
├── services/
│   ├── ai.js
│
├── styles/
│   ├── home.css
│
├── App.jsx
├── main.jsx
🚀 Installation
1. Clone Repository
git clone <your-repository-link>
2. Move into Project
cd ai-story-generator
3. Install Dependencies
npm install
4. Start Development Server
npm run dev
🔑 Environment Variables

Create .env file:

VITE_OPENROUTER_API_KEY=your_api_key_here
🧠 How It Works
Step 1

User selects:

Genre
Mood
Language
Characters
Step 2

Prompt is dynamically created.

Example:

Write a fantasy emotional story in Tamil
about a lonely girl and a dragon.
Step 3

OpenRouter AI generates:

Story title
Cinematic story
Emotional dialogue
Step 4

Typewriter animation renders story gradually.

Step 5

Voice narration reads story aloud.

🎯 Performance Optimizations
Optimized component structure
Reusable React components
Efficient state management
Responsive rendering
Minimal dependencies
Smooth animations
📸 Future Improvements
AI image generation
Download story as PDF
Story history
Authentication
Cloud database
Story sharing
AI background music
Streaming AI responses
Character avatar generation
Interactive story choices
🌐 Deployment

Deployed using:

Vercel
