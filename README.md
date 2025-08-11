# Code Review AI Tool

An AI-powered **code review application** built with **React (Frontend)** and **Node.js + Express (Backend)**.  
It allows you to write or paste code in a Monaco Editor, send it to an AI model, and receive **automated, styled code reviews** in real-time.

---

## 🚀 Features
- **Live Code Editor** using Monaco (VS Code style)
- **AI-powered review generation**
- **Syntax highlighting** in reviews
- **Beautiful split-view UI**: Editor on the left, Review on the right
- **Responsive design** with fixed section headers
- **Scroll-synced review and editor sections**

---

## 📂 Project Structure
code-review-main/
├── BackEnd/ # Node.js backend API
│ ├── server.js # Main Express server
│ ├── package.json # Backend dependencies
│ └── .env # API keys and config
│
├── FrontEnd/ # React frontend
│ ├── src/
│ │ ├── App.jsx # Main UI
│ │ ├── App.css # Styling
│ │ └── ...
│ └── package.json # Frontend dependencies
│
└── README.md # Project documentation
