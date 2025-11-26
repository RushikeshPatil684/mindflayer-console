# WASM Breakout

**Difficulty:** Very Hard  
**Category:** JavaScript Reverse Engineering, Obfuscation

---

## 📖 Description

Welcome to the Hawkins Lab NeuroLink Processor System. The core JavaScript module has been corrupted and contains classified information obfuscated within its structure. Your mission is to reverse engineer the JavaScript code to extract the hidden unlock key.

The system appears to execute normally, but the output is scrambled. The truth lies buried deep within the obfuscated code—only those who can read the machine's mind will succeed.

---

## 🎯 Objective

Reverse engineer the JavaScript module to find the embedded unlock key, then submit it to unlock the flag.

---

## 🚀 How to Run

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation & Setup

```bash
npm install
npm start
```

Open your browser and navigate to `http://localhost:3000`

---

## 💡 Hints

- **Hint 1:** Browser DevTools includes powerful JavaScript debugging features. Try the Sources panel.

- **Hint 2:** Inspect the JavaScript source code. Look for encoded data, XOR operations, and obfuscated strings.

- **Hint 3:** Comments in code can sometimes contain hidden clues. Pay attention to everything.

---

## 🎮 How to Play

1. Visit the NeuroLink Core interface
2. Click "Run Core Scan" to execute the JavaScript module
3. Notice the scrambled output—this is not the real key
4. Open browser DevTools → Sources → find `app.js`
5. Inspect the code structure, look for encoded data and obfuscation techniques
6. Extract the hidden unlock key from the obfuscated code
7. Enter the key in the unlock form and submit

---

## 🛠️ Tools & Techniques

- Browser DevTools (Sources panel for JavaScript debugging)
- Code beautifiers and deobfuscators
- Understanding of XOR encoding
- Base64 decoding
- Pattern recognition in obfuscated code

---

## 🏗️ Project Structure

```
wasm-breakout/
├── package.json          # Project dependencies
├── server.js            # Express server with /unlock route
├── Dockerfile           # Docker container configuration
├── .gitignore          # Git ignore rules
├── README.md           # This file
└── public/
    ├── index.html      # Main UI
    ├── js/
    │   └── app.js      # Obfuscated JavaScript core to reverse engineer
    └── css/
        └── styles.css  # Hawkins Lab styling
```

---

## 🐳 Docker Support

Build and run with Docker:

```bash
docker build -t wasm-breakout .
docker run -p 3000:3000 wasm-breakout
```

---

## 📝 Notes

- This challenge requires JavaScript reverse engineering skills
- The scrambled output from the scan function is intentionally misleading
- The real key is embedded in obfuscated form within the JavaScript code
- No special tools are strictly required—modern browsers have built-in debugging

---

**"Not everything computed is true. Sometimes you must read the machine's mind."**

---

*Hawkins Laboratory NeuroLink Security System*
