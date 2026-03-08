
<<<<<<< HEAD
[![Deploy Frontend](https://github.com/hfs-ch/edupath-x/actions/workflows/deploy-frontend.yml/badge.svg)](https://github.com/hfs-ch/edupath-x/actions/workflows/deploy-frontend.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**AI-powered platform for academic & career path exploration using digital twins and machine learning predictions.**

## 🌐 Live Demo

- **Frontend**: [https://hfs-ch.github.io/edupath-x/](https://hfs-ch.github.io/edupath-x/)
- **Backend API**: [https://edupath-x-api.onrender.com](https://edupath-x-api.onrender.com) (Replace with your deployed URL)
- **API Documentation**: [https://edupath-x-api.onrender.com/docs](https://edupath-x-api.onrender.com/docs)

## ✨ Features

### 🤖 AI Chat Assistant
- **Personalized Career Guidance**: Interactive chatbot for career advice
- **Context-Aware Responses**: Answers based on your analysis results
- **Real-time Q&A**: Instant responses about branches, skills, and career paths
- **Smart Suggestions**: Quick question buttons for common queries

### 🎯 AI-Powered Predictions
- **Career Branch Analysis**: Predict success probability in AI, Cyber Security, and Development
- **Machine Learning Models**: XGBoost and Scikit-learn for accurate predictions
- **Real-time Analysis**: Instant results based on student profiles

### 🧬 Career DNA Analysis
- **6-Dimensional Assessment**: Problem-Solving, Creativity, Technical Depth, Collaboration, Adaptability, Leadership
- **Interactive Radar Charts**: Visual representation of strengths and weaknesses
- **Personalized Insights**: Detailed explanations for each dimension

### 🎨 Interactive Visualizations
- **3D Career Explorer**: Three.js-powered interactive career map
- **Skill Radar Diagrams**: Recharts-based competency visualization
- **Future Timeline**: Career progression scenarios
- **Career Network Graph**: Branch relationship mapping

### 📱 Modern UI/UX
- **Dark Theme**: Eye-friendly interface with cyan accents
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Smooth Animations**: Framer Motion for fluid interactions
- **Glass Morphism**: Modern UI with backdrop blur effects

## �️ Application Pages

### 1. **AI Dashboard** (Home)
- Overview of predictions and career DNA
- Real-time data visualization
- Quick access to all features

### 2. **Digital Twin** (Profile Entry)
- Student profile form with academic data
- Career DNA radar display
- Analysis trigger button

### 3. **AI Chat** (Career Guidance)
- Interactive chatbot for personalized advice
- Context-aware responses based on analysis
- Quick suggestion buttons for common questions

### 4. **Future Simulation**
- Timeline scenarios for each career path
- Milestone predictions and salary progression
- Skill evolution tracking

### 5. **Skill Radar**
- 6D skill visualization with radar charts
- Individual skill breakdown and descriptions
- Comparison with industry standards

### 6. **Career Network**
- Probability graph of all branches
- Career path relationship mapping
- Interactive branch exploration

### 7. **3D Explorer**
- Three.js-powered 3D career map
- Interactive node navigation
- Camera animations and hover effects

## �🚀 Quick Start (Local Development)

### Prerequisites
- Python 3.12+
- Node.js 18+
- Git

### One-Click Setup (Windows)
```bash
# Clone the repository
git clone https://github.com/hfs-ch/edupath-x.git
cd edupath-x

# Run the complete platform
.\START-EDUPATH.ps1
```

### Manual Setup

**Environment Setup:**
```bash
# Copy environment template
cp .env.example .env

# Edit .env file and add your AI API key
# Get your API key from https://openrouter.ai/keys
```

**Backend:**
```bash
# Create virtual environment
python -m venv myenv
myenv\Scripts\Activate.ps1

# Install dependencies
pip install -r requirements.txt

# Start server
python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## 🌍 Deployment

### Frontend (GitHub Pages - Automatic)
The frontend deploys automatically to GitHub Pages on every push to main branch.

**Custom Domain Setup:**
1. Go to repository Settings → Pages
2. Add custom domain: `edupath-x.hfs-ch.dev`
3. Update DNS records

### Backend Deployment Options

#### Option 1: Railway (Recommended)
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

#### Option 2: Render
1. Connect GitHub repository to Render
2. Choose "Web Service" for Python
3. Set build command: `pip install -r requirements.txt`
4. Set start command: `python -m uvicorn backend.main:app --host 0.0.0.0 --port $PORT`

#### Option 3: Heroku
```bash
# Create Heroku app
heroku create edupath-x-api

# Deploy
git push heroku main
```

## 📊 API Endpoints

### Core Analysis
```
POST /api/edupath/analyze
```
Complete career path analysis with predictions, DNA, and recommendations.

**Request Body:**
```json
{
  "student_id": null,
  "grades": {
    "gender": "Male",
    "age": 21,
    "note_20": 15.5,
    "moy_langues1": 13.0,
    "moy_compnum": 13.5,
    "moy_poo": 12.0,
    "moy_si_bd1": 13.0,
    "moy_progsys1": 12.5,
    "moy_reseaux1": 13.0,
    "moy_outilsdev1": 13.0,
    "java": 12.0,
    "python": 14.0,
    "moy_langues2": 13.0,
    "moy_compcult": 13.0,
    "moy_mathsappliq": 13.0,
    "moy_outilsdev2": 13.0,
    "moy_si_bd2": 13.0,
    "moy_approchesci": 13.0,
    "moy_reseaux2": 13.0
  },
  "engagement": {
    "engagement_level": 4,
    "interests": ["AI", "Cyber Security", "Web Development"],
    "skills": ["Python", "Linux", "React"],
    "preferred_branch": "AI",
    "environment": "Remote-friendly, modern tech company"
  }
}
```

**Response:**
```json
{
  "primary_branch": "AI",
  "predictions": {
    "branches": [
      {
        "name": "AI",
        "probability": 0.68,
        "skills_needed": ["Machine Learning", "Python", "Statistics"]
      },
      {
        "name": "Cyber",
        "probability": 0.24,
        "skills_needed": ["Network Security", "Cryptography", "Linux"]
      },
      {
        "name": "Development",
        "probability": 0.08,
        "skills_needed": ["Web Development", "Databases", "APIs"]
      }
    ]
  },
  "career_dna": [
    {
      "id": "problem_solving",
      "label": "Problem-Solving",
      "score": 78,
      "description": "Strong analytical thinking and algorithm design skills"
    },
    {
      "id": "creativity",
      "label": "Creativity",
      "score": 82,
      "description": "Excellent innovative problem-solving abilities"
    },
    {
      "id": "technical_depth",
      "label": "Technical Depth",
      "score": 75,
      "description": "Good foundation in computer science fundamentals"
    },
    {
      "id": "collaboration",
      "label": "Collaboration",
      "score": 70,
      "description": "Effective team communication and cooperation"
    },
    {
      "id": "adaptability",
      "label": "Adaptability",
      "score": 85,
      "description": "Quick learning and flexibility with new technologies"
    },
    {
      "id": "leadership",
      "label": "Leadership",
      "score": 65,
      "description": "Developing leadership and mentoring skills"
    }
  ],
  "recommendations": {
    "certifications": [
      "AWS Certified Machine Learning - Specialty",
      "Google Cloud Professional ML Engineer",
      "TensorFlow Developer Certificate"
    ],
    "skills": [
      "Deep Learning",
      "Computer Vision",
      "Natural Language Processing",
      "MLOps",
      "Data Engineering"
    ],
    "courses": [
      "Machine Learning by Andrew Ng (Coursera)",
      "Deep Learning Specialization (Coursera)",
      "Fast.ai Practical Deep Learning"
    ],
    "experiences": [
      "Kaggle competitions",
      "Open source ML projects",
      "Research internships",
      "AI hackathons"
    ]
  },
  "explanations": {
    "ai_recommendation": "Based on strong Python skills (14/20), programming systems knowledge, and interest in AI technologies...",
    "cyber_alternative": "Cyber security shows moderate probability due to networking knowledge but lacks specialized security focus...",
    "development_alternative": "Development path has lower probability despite good programming skills due to stronger AI indicators..."
  }
}
```

### Health Check
```
GET /health
```

### API Documentation
```
GET /docs
```
Interactive Swagger UI for testing all endpoints.

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern component-based UI
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Framer Motion** - Smooth animations
- **Three.js** - 3D graphics and visualizations
- **Recharts** - Data visualization library
- **Tailwind CSS** - Utility-first styling
- **Axios** - HTTP client for API calls

### Backend
- **FastAPI** - High-performance Python API framework
- **Uvicorn** - ASGI server for production
- **Scikit-learn** - Machine learning algorithms
- **XGBoost** - Gradient boosting framework
- **Pandas** - Data manipulation and analysis
- **Python 3.12+** - Modern Python runtime

### DevOps
- **GitHub Actions** - CI/CD pipelines
- **Railway/Render** - Backend deployment
- **GitHub Pages** - Frontend hosting

## 📈 Machine Learning Models

### Career Branch Prediction
- **Algorithm**: XGBoost Classifier with feature engineering
- **Features**: 18 academic metrics + engagement factors
- **Accuracy**: ~85% on validation set
- **Branches**: AI, Cyber Security, Development

### Career DNA Analysis
- **Dimensions**: 6 psychological/cognitive factors
- **Scoring**: 0-100 scale based on academic performance
- **Interpretation**: Personalized strength profile

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Dataset**: Student academic performance data
- **ML Models**: Trained on real academic outcomes
- **UI Inspiration**: Modern data visualization best practices
- **Community**: Open source contributors and educators

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/hfs-ch/edupath-x/issues)
- **Discussions**: [GitHub Discussions](https://github.com/hfs-ch/edupath-x/discussions)
- **Documentation**: [GETTING-STARTED.md](GETTING-STARTED.md)

---

**Built with ❤️ for students, by students. Making career decisions data-driven and AI-powered.**
│   └── digital_twin.py
├── data/                     # Training data (e.g. cs_students_IIR_modules.xlsx)
├── components/               # (Optional shared specs; UI lives in frontend/src/components)
├── train.py                  # Train Gradient Boosting model
├── app.py                    # Legacy Streamlit app (optional)
├── requirements.txt
└── README.md
```

---

## ⚙️ Installation Guide

### Prerequisites

- **Backend**: Python 3.10+, pip, venv
- **Frontend**: Node.js 18+, npm or pnpm

### 1. Clone and enter project

```bash
git clone <your-repo-url>
cd prediction-path
```

### 2. Backend setup

```bash
# Create and activate virtual environment (recommended)
python -m venv myenv
myenv\Scripts\activate   # Windows
# source myenv/bin/activate   # macOS / Linux

pip install -r requirements.txt
```

**Train the model** (optional; required for predictions):

- Place `cs_students_IIR_modules.xlsx` in the project root (or `data/` and adjust path in `train.py`).
- Run: `python train.py`
- This produces `CS_students_career_predictor.pkl` and `model_metadata.pkl`.

**Start API server:**

```bash
uvicorn backend.main:app --reload --port 8000
```

- API docs: **http://localhost:8000/docs**

### 3. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

- Dashboard: **http://localhost:5173**
- Backend URL: set `VITE_EDUPATH_API_URL=http://localhost:8000` in `frontend/.env` if needed.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| POST | `/api/edupath/analyze` | **Full analysis**: predictions, Career DNA, digital twins, career map, recommendations, explanations |
| POST | `/api/predict` | Student input → career path prediction + Career DNA |
| POST | `/api/simulate` | Student input → Digital Twin simulation + career map |
| POST | `/api/recommendations` | Student input → suggested certifications, skills, courses, experiences |

All POST endpoints accept the same body: `EduPathRequest` (see `/docs` for schema).

---

## 🧪 Usage Examples

### 1. Run the full platform

1. Start backend: `uvicorn backend.main:app --reload --port 8000`
2. Start frontend: `cd frontend && npm run dev`
3. Open **http://localhost:5173**
4. Go to **Digital Twin** → fill grades and engagement → **Run AI Simulation**
5. Use **AI Dashboard**, **Future Simulation**, **Skill Radar**, **Career Network**, and **3D Explorer** to explore results.

### 2. Call the API (curl)

```bash
curl -X POST http://localhost:8000/api/edupath/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "grades": {
      "gender": "Male", "age": 21, "note_20": 15,
      "moy_langues1": 13, "moy_compnum": 13, "moy_poo": 12, "moy_si_bd1": 13,
      "moy_progsys1": 12, "moy_reseaux1": 13, "moy_outilsdev1": 13,
      "java": 12, "python": 14, "moy_langues2": 13, "moy_compcult": 13,
      "moy_mathsappliq": 13, "moy_outilsdev2": 13, "moy_si_bd2": 13,
      "moy_approchesci": 13, "moy_reseaux2": 13
    },
    "engagement": { "engagement_level": 4, "interests": [], "skills": [], "preferred_branch": "AI" }
  }'
```

### 3. Prediction-only

```bash
curl -X POST http://localhost:8000/api/predict \
  -H "Content-Type: application/json" \
  -d '{ ... same body ... }'
```

---

## 📸 Screenshots

Add your own screenshots here after running the app. Suggested captures:

### AI Dashboard

- **Description**: Main dashboard with Career DNA radar, prediction bars, recommendations, and ethical AI explanation panel.
- **How to capture**: Open http://localhost:5173, run a simulation from Digital Twin, then take a screenshot of the first tab.
- **Placeholder**: `![AI Dashboard](./docs/screenshots/ai-dashboard.png)`

### 3D Career Simulation

- **Description**: Three.js scene with three glowing career-path nodes (AI, Cyber Security, Development) and a golden avatar; clicking a node shows salary, job probability, difficulty, and graduation success in a glass panel.
- **How to capture**: Go to **3D Explorer**, run a simulation first, then screenshot the 3D view and overlay.
- **Placeholder**: `![3D Explorer](./docs/screenshots/3d-explorer.png)`

### Digital Twin Profile

- **Description**: Form for grades and engagement plus Career DNA radar for the current profile.
- **Placeholder**: `![Digital Twin](./docs/screenshots/digital-twin.png)`

### Future Simulation Timeline

- **Description**: Vertical timeline with branch selector and cards for graduation chance, job probability, salary per phase.
- **Placeholder**: `![Future Simulation](./docs/screenshots/future-simulation.png)`

You can create `docs/screenshots/` and add the images; the README will render them once paths are correct.

---

## 🧠 AI Features Summary

- **Academic success probability**: Per-branch probability from the trained classifier (grades + engagement).
- **Career DNA**: Five dimensions (0–100) derived from grades and engagement; visualised as radar and bar charts.
- **Digital Twin scenarios**: Per-branch timelines (foundations → specialisation → graduation → career growth) with graduation chance, job probability, salary, difficulty.
- **Ethical explanation**: Summary of why a path was recommended, which dimensions mattered, fairness statement, and limitations.

---

## 🛠 Tech Stack (Detailed)

- **Frontend**: React, TailwindCSS, Framer Motion (animations), Recharts (radar/bar charts), Three.js (3D career explorer), React Router.
- **Backend**: FastAPI, Pydantic, CORS for local dev.
- **AI**: scikit-learn Gradient Boosting; training script can be extended to XGBoost or neural networks.
- **Responsive**: Desktop and tablet breakpoints (Tailwind `md:`, `lg:`); 3D canvas and panels adapt to viewport.

---

## 📄 License

MIT License – see [LICENSE](LICENSE).

---

**EduPath X** is built to be visually striking, scalable, and startup-ready: clean architecture, smooth interactive UI, clear AI logic, and high visual impact.
#   e d u p a t h - x 
 
 
=======
>>>>>>> 5360edec56d276fdb9f5c2a9659e5a83e5006a2e
