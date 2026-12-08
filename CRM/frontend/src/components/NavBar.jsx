import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="flex gap-4 flex-wrap mb-10">

      <Link to="/dashboard">
        <button className="px-5 py-2 bg-emerald-600 rounded-xl text-white">
          Dashboard
        </button>
      </Link>

      <Link to="/add-candidate">
        <button className="px-5 py-2 bg-white/10 border border-white/20 rounded-xl text-white">
          Candidates
        </button>
      </Link>

      <Link to="/jobs">
        <button className="px-5 py-2 bg-white/10 border border-white/20 rounded-xl text-white">
          Jobs
        </button>
      </Link>

      <Link to="/upload-resume">
        <button className="px-5 py-2 bg-white/10 border border-white/20 rounded-xl text-white">
          Resume Upload
        </button>
      </Link>

      <Link to="/kanban">
        <button className="px-5 py-2 bg-white/10 border border-white/20 rounded-xl text-white">
          Kanban
        </button>
      </Link>

      <Link to="/profile">
        <button className="px-5 py-2 bg-white/10 border border-white/20 rounded-xl text-white">
          Profile
        </button>
      </Link>

    </div>
  );
}

export default Navbar;