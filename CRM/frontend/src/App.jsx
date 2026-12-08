import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Candidates from "./pages/Candidates";
import AddCandidate from "./pages/AddCandidate";
import CandidateProfile from "./pages/CandidateProfile";
import DeleteCandidate from "./pages/DeleteCandidate";
import JobsList from "./pages/JobsList";

// Models
import UploadResume from "./components/UploadResume";

// Components
import CandidateList from "./components/CandidateList";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN */}
        <Route path="/" element={<Login />} />

        {/* DASHBOARD */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* CANDIDATES */}
        <Route path="/candidates" element={<Candidates />} />

        {/* ADD CANDIDATE */}
        <Route path="/add-candidate" element={<AddCandidate />} />

        {/* CANDIDATE LIST */}
        <Route path="/candidate-list" element={<CandidateList />} />

        {/* CANDIDATE PROFILE */}
        <Route
          path="/candidate-profile/:id"
          element={<CandidateProfile />}
        />

        {/* DELETE CANDIDATE */}
        <Route
          path="/delete-candidate"
          element={<DeleteCandidate />}
        />

        {/* UPLOAD RESUME */}
        <Route
          path="/upload-resume"
          element={<UploadResume />}
        />

         <Route
            path="/jobs"
            element={<JobsList />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;