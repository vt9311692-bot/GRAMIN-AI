# 🌾 GraminAI - Rural Public Welfare Voice Assistant

**GraminAI** is a premium, accessibility-first web application designed to bridge the digital divide for rural communities in India. By utilizing a speech-driven interface that supports multiple local languages and regional dialects, GraminAI allows users to seamlessly discover eligible welfare schemes, verify demographic prerequisites, and file anonymous grievance complaints regarding bribery or administration delays.

---

## 🚀 Live Demo & Visuals

> [!NOTE]
> GraminAI features a responsive Glassmorphic dashboard tailored for both mobile devices (as an installable-like web app) and large desktop monitors.

- **Theme Toggle**: Real-time Light & Dark mode adaptation.
- **Multilingual Selector**: Instant toggle between standard English, Hindi (हिन्दी), Khortha (खोरठा), and Santhali (ᱥᱟᱱᱛᱟᱲᱤ).
- **Interactive Audio Wave Visualizer**: Stimulating microphone capture animations.

---

## ✨ Key Features

### 🎙️ 1. Push-to-Talk Multilingual Speech Simulation
- Highly accessible voice query portal designed for rural beneficiaries.
- Supports regional dialects including **Khortha** and **Santhali** along with **Hindi** and **English**.
- Features an active, smooth CSS audio wave visualizer when recording.
- Simulates semantic match parsing to show highly relevant government benefits based on oral inputs.

### 📊 2. Dynamic Demographic Profiling & Stepper Filters
- Users can input their demographic information (State/District, Annual Income, Occupation/Category, and Age) to filter schemes automatically.
- Profiles are stored **entirely offline** in the browser's local storage to preserve anonymity and data privacy.
- Interactive stepper guides you through application procedures.

### 📂 3. Verified Welfare Schemes Database
GraminAI comes pre-seeded with major central and state government schemes (e.g., Jharkhand State specific initiatives):
- **PM-KISAN Samman Nidhi** (Farming Assistance - ₹6,000/yr)
- **PM Awas Yojana (Gramin)** (Housing Assistance - ₹1.2 Lakhs)
- **Indira Gandhi National Old Age Pension (IGNOAP)** (Pension Support - ₹1,000/mo)
- **Mukhyamantri Maiya Samman Yojana (JMMSY)** (Women Empowerment - ₹2,500/mo)
- **Savitribai Phule Kishori Samriddhi Yojana (SPKSY)** (Education Support - Up to ₹20,000)
- **Guruji Student Credit Card (GSCC)** (Professional Loans up to ₹15 Lakhs @ 4%)
- **Abua Awas Yojana (AAY)** (State Housing Support - ₹2 Lakhs)
- **Jharkhand Rajya Fasal Rahat Yojana (JRFRY)** (Crop Compensation - Up to ₹4,000/acre)

### 🛡️ 4. Secure Anonymous Complaint Portal (Grievance Redressal)
- File grievances regarding public service delays, bribery demands, or corrupt officials.
- **Complete Anonymity Shield**: Complaints are logged securely without exposing personal identities.
- Voice & file upload capture interface (supports documents, photos, or voice notes up to 10MB).
- **Status Tracker Console**: Input any Case ID (e.g., `#GRM-20412`) to view the interactive, live status pipeline (Filed ➡️ Review ➡️ Resolved).

### 🔑 5. OTP-based User Authentication
- Simulates secure verification via a 4-Digit OTP sent to the user's mobile number.
- Welcomes user dynamically once authenticated.

---

## 🛠️ Technology Stack

- **Core Structure**: HTML5 (Semantic elements)
- **Styling Layer**: Tailwind CSS (loaded via Play CDN & tailwind.config.js extension rules) + Vanilla CSS (`index.css`)
- **App Logic**: Vanilla JavaScript (ES6 Modules, localized state, interactive UI hooks)
- **Bundler / Server**: Vite
- **Typography**: Outfit (Google Fonts) for rounded, premium legibility
- **Icons**: Hand-optimized inline SVGs

---

## 📂 Project Structure

```
├── index.html            # Main markup including dialog modals, stepper structures, & forms
├── main.js               # Localization dictionary, UI event controllers, audio simulations
├── index.css             # Base styles, focus ring accessibilities, and custom scrollbar styles
├── package.json          # Node dependencies, build commands, and configurations
├── postcss.config.js     # PostCSS configurations for Tailwind
├── tailwind.config.js    # Custom brand extensions (color palettes: brand-blue, brand-green)
└── vite.config.js        # Vite local development server overrides (Port 3000)
```

---

## ⚙️ Installation & Running Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Steps to Run
1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd "GRAMIN AI"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   The application will be served at `http://localhost:3000`.

4. **Build the production bundle:**
   ```bash
   npm run build
   ```
   The production-ready assets will be generated in the `dist/` directory.

---

## 🤝 Contribution Guidelines
GraminAI is a public welfare project. Contributions to add more local dialects, additional welfare schemes, or real-time Web Speech APIs are welcome! Please open an issue or submit a pull request.
