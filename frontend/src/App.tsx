import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import type {
  EduPathRequest,
  EduPathResponse,
  BranchName,
} from "./api/types";
import { analyzeStudent } from "./api/edupath";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import { AIDashboard } from "./pages/AIDashboard";
import { DigitalTwinProfile } from "./pages/DigitalTwinProfile";
import { FutureSimulation } from "./pages/FutureSimulation";
import { SkillRadar } from "./pages/SkillRadar";
import { CareerNetwork } from "./pages/CareerNetwork";
import { CareerExplorer3DPage } from "./pages/CareerExplorer3DPage";
import { AIChatPage } from "./pages/AIChatPage";

function App() {
  const [analysis, setAnalysis] = useState<EduPathResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeBranch, setActiveBranch] = useState<BranchName | null>(null);

  const handleAnalyze = async (payload: EduPathRequest) => {
    setLoading(true);
    setError(null);
    try {
      const result = await analyzeStudent(payload);
      setAnalysis(result);
      setActiveBranch(result.primary_branch);
    } catch (e: any) {
      console.error(e);
      setError(
        e?.response?.data?.detail ??
          "Unable to contact the EduPath X backend. Is it running on port 8000?"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <BrowserRouter>
      <DashboardLayout>
        <Routes>
          <Route
            path="/"
            element={<AIDashboard analysis={analysis} error={error} />}
          />
          <Route
            path="/digital-twin"
            element={
              <DigitalTwinProfile
                analysis={analysis}
                onAnalyze={handleAnalyze}
                loading={loading}
              />
            }
          />
          <Route
            path="/future-simulation"
            element={
              <FutureSimulation
                analysis={analysis}
                activeBranch={activeBranch}
                onBranchChange={setActiveBranch}
              />
            }
          />
          <Route
            path="/skill-radar"
            element={<SkillRadar analysis={analysis} />}
          />
          <Route
            path="/career-network"
            element={<CareerNetwork analysis={analysis} />}
          />
          <Route
            path="/3d-explorer"
            element={<CareerExplorer3DPage analysis={analysis} />}
          />
          <Route
            path="/ai-chat"
            element={
              <AIChatPage
                analysis={analysis}
                onAnalyze={handleAnalyze}
                loading={loading}
              />
            }
          />
        </Routes>
      </DashboardLayout>
    </BrowserRouter>
  );
}

export default App;

