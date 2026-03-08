# 🎓 EduPath X - AI-Powered Academic & Career Path Exploration Platform

## 🚀 Quick Start

### Option 1: One-Click Startup (Windows PowerShell)
```powershell
.\START-EDUPATH.ps1
```

### Option 2: Manual Startup

**Terminal 1 - Backend:**
```bash
myenv\Scripts\Activate.ps1
python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

---

## 📍 URLs

| Component | URL | Description |
|-----------|-----|-------------|
| **Frontend** | http://localhost:5174 | React interactive dashboard |
| **Backend** | http://localhost:8000 | FastAPI REST API |
| **API Docs** | http://localhost:8000/docs | Swagger interactive documentation |
| **Health Check** | http://localhost:8000/health | Backend health status |

---

## 📝 How to Use

### 1. **Access the Platform**
Open your browser and go to: **http://localhost:5174**

### 2. **Navigate to Digital Twin**
- Click on the **"Digital Twin"** tab in the left navigation
- This is where you'll input student profile data

### 3. **Fill Student Profile**
Complete the form with:
- **Gender**: Select Male/Female
- **Age**: Student's current age
- **Grades**: Various course averages:
  - `note_20`: GPA (out of 20)
  - Programming language grades (Python, Java, etc.)
  - Subject averages (Networks, Databases, etc.)
  - And more...
- **Engagement Level**: 1-5 scale of involvement
- **Interests**: Comma-separated (e.g., "AI, Cyber Security, Web Dev")
- **Skills**: Comma-separated (e.g., "Python, Linux, React")
- **Preferred Branch**: AI, Cyber, or Development
- **Work Environment**: Preferred company type/culture

### 4. **Analyze Career Path**
Click **"Analyze My Career Path"** button

### 5. **View Results**
The platform displays:

#### 🎯 **AI Prediction Engine**
- Primary recommended branch
- Confidence percentage
- Probability distribution across all branches (AI, Cyber, Development)

#### 🧬 **Career DNA**
- 6-dimensional strength fingerprint:
  - **Problem-Solving**: Logic and algorithm mastery
  - **Creativity**: Innovation and out-of-box thinking
  - **Technical Depth**: Advanced technical knowledge
  - **Collaboration**: Team communication skills
  - **Adaptability**: Learning and flexibility
  - **Leadership**: Guidance and management capability

#### 📊 **Skill Radar**
- Visual representation of your strength fingerprint
- Individual skill scores and descriptions

#### 💡 **Recommendations**
- Suggested certifications
- Required skills to develop
- Recommended courses and learning paths
- Real-world experiences to pursue

#### 🔍 **Explainability**
- Why each branch was recommended
- Key factors influencing predictions
- Ethical AI insights into decision-making

---

## 🗺️ Platform Pages

### 1. **AI Dashboard** (Home)
- Overview of predictions
- Career DNA visualization
- Recommendations summary
- AI explanations panel

### 2. **Digital Twin** (Profile Entry)
- Student profile form
- Career DNA radar display
- Real-time profile analysis
- "Analyze My Career Path" button

### 3. **Future Simulation**
- Timeline scenarios for each career path
- Milestone predictions
- Salary progression
- Skill evolution tracking

### 4. **Skill Radar**
- 6D skill visualization
- Individual skill breakdown
- Comparison with industry standards
- Development recommendations

### 5. **Career Network**
- Probability graph of all branches
- Connection visualization
- Career path relationships
- Skills required for each path

### 6. **3D Explorer**
- Interactive 3D career map
- Cluster-based branch exploration
- Camera animations
- Hover tooltips with career details

---

## 💻 Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** - Lightning-fast build tool
- **Framer Motion** - Smooth animations
- **Recharts** - Data visualizations
- **Three.js** - 3D graphics
- **Tailwind CSS** - Utility-first styling
- **Axios** - HTTP client

### Backend
- **FastAPI** - Modern Python API framework
- **Uvicorn** - ASGI server
- **Scikit-learn** - ML predictions
- **Pandas** - Data processing
- **XGBoost** - Advanced ML models
- **Python 3.12+**

---

## 🔌 API Endpoints

### GET `/` 
Welcome message and API info

### GET `/health`
Backend health status check
**Response:**
```json
{
  "status": "ok",
  "message": "EduPath X backend is running."
}
```

### POST `/api/edupath/analyze`
Complete analysis of student profile
**Request Body:**
```json
{
  "student_id": null,
  "grades": {
    "gender": "Male",
    "age": 21,
    "note_20": 15,
    "moy_langues1": 13,
    "...": 12
  },
  "engagement": {
    "engagement_level": 4,
    "interests": ["AI", "Cyber Security"],
    "skills": ["Python", "Linux"],
    "preferred_branch": "AI",
    "environment": "Remote-friendly"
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
        "probability": 0.65,
        "skills_needed": []
      },
      ...
    ]
  },
  "career_dna": [
    {
      "id": "problem_solving",
      "label": "Problem-Solving",
      "score": 78,
      "description": "..."
    },
    ...
  ],
  "recommendations": {
    "certifications": [],
    "skills": [],
    "courses": []
  },
  "explanations": {...}
}
```

---

## 🐛 Troubleshooting

### Frontend Won't Load
- Check if `http://localhost:5174` is accessible
- Verify Vite server is running in second terminal
- Check browser console for errors (F12)

### Backend Not Responding
- Verify backend terminal shows no errors
- Check if `http://localhost:8000/health` returns a response
- Ensure port 8000 is not in use: `netstat -ano | findstr :8000`

### CORS Errors
- Backend CORS is configured to accept localhost:5173-5175 and 127.0.0.1
- If using different port, update `backend/main.py`

### API Calls Failing
- Check API docs: `http://localhost:8000/docs`
- Verify request format matches examples
- Look at browser Network tab for request/response details

---

## 📦 Installation (First Time Only)

### 1. Clone Repository
```bash
git clone https://github.com/Hassanezz11/prediction-path.git
cd prediction-path
```

### 2. Setup Python Virtual Environment
```bash
python -m venv myenv
myenv\Scripts\Activate.ps1
```

### 3. Install Backend Dependencies
```bash
pip install -r requirements.txt
```

### 4. Setup Frontend
```bash
cd frontend
npm install
cd ..
```

### 5. Run One-Click Startup
```bash
.\START-EDUPATH.ps1
```

---

## 🎨 Visual Features

✨ **Interactive Visualizations**
- Real-time data updates
- Smooth animations and transitions
- 3D career path exploration
- Radar diagrams and charts
- Progress bars and indicators

🎯 **Dark Theme**
- Eye-friendly dark mode
- Cyan accent colors
- Glass-morphism UI elements
- Gradient backgrounds

📱 **Responsive Design**
- Works on desktop, tablet, mobile
- Adaptive layouts
- Touch-friendly interfaces

---

## 📊 Student Profile Data

The platform analyzes multiple academic metrics:
- **Core Subjects**: Note_20 (overall GPA)
- **Programming Languages**: Python, Java, etc.
- **Technical Courses**: Networks, Databases, POO, Systems
- **Languages**: English, French competency
- **Engagement**: Participation level (1-5)
- **Soft Skills**: Problem-solving, creativity, collaboration
- **Personal Preferences**: Career interests, desired environment

---

## 🔐 Data Privacy

- No data is stored permanently
- Predictions are generated in real-time
- Each analysis is independent
- No tracking or profiling beyond this session

---

## 📞 Support

For issues or features:
1. Check API docs: `http://localhost:8000/docs`
2. Review error messages in browser console
3. Verify all services are running
4. Check that ports 5174 and 8000 are available

---

## 🎓 About EduPath X

EduPath X is an AI-powered platform that helps students and educators:
- Predict academic success in different career branches
- Understand individual strength profiles
- Simulate future career scenarios
- Get personalized learning recommendations
- Make data-informed career decisions

Built with cutting-edge AI/ML, interactive visualizations, and ethical AI principles.

---

**Version:** 1.0.0  
**Status:** ✅ Live - Experimental Guidance Only  
**Last Updated:** March 2026
