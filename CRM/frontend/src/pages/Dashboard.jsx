import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    const savedCandidates =
      JSON.parse(localStorage.getItem("candidates")) || [];

    setCandidates(savedCandidates);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-green-950 to-emerald-900 p-10">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-5xl font-bold text-white">
          SmartRecruit CRM
        </h1>

        <p className="text-gray-300 mt-2">
          Recruitment Management Platform
        </p>
      </div>


      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">

        {/* Candidates */}
        <Link to="/candidates">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer">

            <h2 className="text-2xl font-bold text-white">
              Candidates
            </h2>

            <p className="text-gray-300 mt-2">
              Add and manage candidates
            </p>

          </div>
        </Link>


        {/* Resume Upload */}
        <Link to="/upload-resume">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer">

            <h2 className="text-2xl font-bold text-white">
              Resume Upload
            </h2>

            <p className="text-gray-300 mt-2">
              Parse resumes automatically
            </p>

          </div>
        </Link>


        {/* Jobs */}
        <Link to="/jobs">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer">

            <h2 className="text-2xl font-bold text-white">
              Jobs
            </h2>

            <p className="text-gray-300 mt-2">
              Manage job openings
            </p>

          </div>
        </Link>

      </div>


      {/* Statistics */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* Total Candidates */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">

          <h3 className="text-white text-lg">
            Total Candidates
          </h3>

          <p className="text-4xl font-bold text-emerald-400 mt-2">
            {candidates.length}
          </p>

        </div>


        {/* Applied */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">

          <h3 className="text-white text-lg">
            Applied
          </h3>

          <p className="text-4xl font-bold text-emerald-400 mt-2">
            {candidates.length}
          </p>

        </div>


        {/* Interviews */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">

          <h3 className="text-white text-lg">
            Interviews
          </h3>

          <p className="text-4xl font-bold text-emerald-400 mt-2">
            0
          </p>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;