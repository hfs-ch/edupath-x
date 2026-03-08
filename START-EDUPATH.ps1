# ============================================================================
# EduPath X - Complete Startup Script
# Launches both backend (FastAPI) and frontend (React) servers
# ============================================================================

Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║           🚀 EduPath X - Complete Platform 🚀              ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Terminal 1: Backend
Write-Host "[1/2] Starting Backend Server (FastAPI + Uvicorn)..." -ForegroundColor Green
Write-Host "      📡 http://localhost:8000" -ForegroundColor Cyan
Write-Host "      📚 API Docs: http://localhost:8000/docs" -ForegroundColor Cyan
Write-Host ""

Start-Process pwsh -ArgumentList "-NoExit -Command `"cd '$PSScriptRoot'; .\myenv\Scripts\Activate.ps1; python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload`""

Start-Sleep -Seconds 3

# Terminal 2: Frontend
Write-Host "[2/2] Starting Frontend Server (React + Vite)..." -ForegroundColor Green
Write-Host "      🎨 http://localhost:5174" -ForegroundColor Cyan
Write-Host ""

Start-Process pwsh -ArgumentList "-NoExit -Command `"cd '$PSScriptRoot\frontend'; npm run dev`""

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║                  ✨ PLATFORM READY ✨                      ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""
Write-Host "The EduPath X platform is now starting in separate windows..." -ForegroundColor Yellow
Write-Host ""
Write-Host "📋 QUICK START:" -ForegroundColor Magenta
Write-Host "  1. Open: http://localhost:5174" -ForegroundColor White
Write-Host "  2. Click on 'Digital Twin' tab" -ForegroundColor White
Write-Host "  3. Fill in student profile and click 'Analyze My Career Path'" -ForegroundColor White
Write-Host "  4. View Career DNA, Predictions, and Recommendations" -ForegroundColor White
Write-Host ""
Write-Host "🔧 API TESTING:" -ForegroundColor Magenta
Write-Host "  - API Docs: http://localhost:8000/docs" -ForegroundColor White
Write-Host "  - Health: http://localhost:8000/health" -ForegroundColor White
Write-Host ""
Write-Host "📱 FEATURES:" -ForegroundColor Magenta
Write-Host "  ✓ AI Dashboard - Real-time predictions" -ForegroundColor White
Write-Host "  ✓ Digital Twin - Student profile analysis" -ForegroundColor White
Write-Host "  ✓ Future Simulation - Career timeline scenarios" -ForegroundColor White
Write-Host "  ✓ 3D Explorer - Interactive career map" -ForegroundColor White
Write-Host "  ✓ Skill Radar - Strength fingerprint visualization" -ForegroundColor White
Write-Host "  ✓ Career Network - Branch probability explorer" -ForegroundColor White
Write-Host ""
Write-Host "Press Ctrl+C in either window to stop the servers" -ForegroundColor Yellow
