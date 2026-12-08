import { Link } from "react-router-dom";

function Candidates() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-green-950 to-emerald-900 p-10">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-5xl font-bold text-white">
          Candidates
        </h1>

        <p className="text-gray-300 mt-2">
          Manage candidate information and recruitment workflow
        </p>
      </div>


      {/* Candidate Options */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">


        {/* ADD CANDIDATE */}

        <Link to="/add-candidate">

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 hover:scale-105 transition cursor-pointer">

            <h2 className="text-2xl font-bold text-white">
              Add Candidate
            </h2>

            <p className="text-gray-300 mt-3">
              Create a new candidate profile.
            </p>

          </div>

        </Link>


        {/* CANDIDATE LIST */}

        <Link to="/candidate-list">

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 hover:scale-105 transition cursor-pointer">

            <h2 className="text-2xl font-bold text-white">
              Candidate List
            </h2>

            <p className="text-gray-300 mt-3">
              View all candidates.
            </p>

          </div>

        </Link>


        {/* CANDIDATE PROFILE */}

        <Link to="/candidate-profile/1">

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 hover:scale-105 transition cursor-pointer">

            <h2 className="text-2xl font-bold text-white">
              Candidate Profile
            </h2>

            <p className="text-gray-300 mt-3">
              View candidate details.
            </p>

          </div>

        </Link>


        {/* DELETE CANDIDATE */}

        <Link to="/delete-candidate">

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 hover:scale-105 transition cursor-pointer">

            <h2 className="text-2xl font-bold text-white">
              Delete Candidate
            </h2>

            <p className="text-gray-300 mt-3">
              Select and remove candidates from the database.
            </p>

          </div>

        </Link>

      </div>


      {/* Back Button */}

      <div className="mt-10">

        <Link to="/dashboard">

          <button className="px-6 py-3 bg-emerald-600 rounded-xl text-white hover:bg-emerald-700">
            Back to Dashboard
          </button>

        </Link>

      </div>

    </div>
  );
}

export default Candidates;