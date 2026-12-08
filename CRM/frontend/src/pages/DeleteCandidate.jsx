import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function DeleteCandidate() {
  const [candidates, setCandidates] = useState([]);
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  // =========================================================
  // GET CANDIDATES FROM MYSQL
  // =========================================================

  const fetchCandidates = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/candidates"
      );

      const data = await response.json();

      if (data.success) {
        setCandidates(data.candidates);
      } else {
        alert(data.message || "Failed to load candidates.");
      }
    } catch (error) {
      console.error("GET CANDIDATES ERROR:", error);
      alert("Cannot connect to Flask backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  // =========================================================
  // SELECT / UNSELECT
  // =========================================================

  const handleSelect = (candidateId) => {
    setSelectedCandidates((previous) => {
      if (previous.includes(candidateId)) {
        return previous.filter((id) => id !== candidateId);
      }

      return [...previous, candidateId];
    });
  };

  // =========================================================
  // SELECT ALL
  // =========================================================

  const handleSelectAll = () => {
    if (selectedCandidates.length === candidates.length) {
      setSelectedCandidates([]);
    } else {
      setSelectedCandidates(
        candidates.map((candidate) => candidate.id)
      );
    }
  };

  // =========================================================
  // DELETE SELECTED CANDIDATES FROM MYSQL
  // =========================================================

  const handleDeleteSelected = async () => {
    if (selectedCandidates.length === 0) {
      alert("Please select at least one candidate.");
      return;
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${selectedCandidates.length} candidate(s)?`
    );

    if (!confirmDelete) {
      return;
    }

    setDeleting(true);

    try {
      // Delete each selected candidate from MySQL
      for (const candidateId of selectedCandidates) {
        const response = await fetch(
          `http://127.0.0.1:5000/api/candidates/${candidateId}`,
          {
            method: "DELETE",
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || `Failed to delete candidate ${candidateId}`
          );
        }
      }

      // Remove deleted candidates from the React screen
      setCandidates((previous) =>
        previous.filter(
          (candidate) =>
            !selectedCandidates.includes(candidate.id)
        )
      );

      // Clear selected checkboxes
      setSelectedCandidates([]);

      alert("Selected candidates deleted successfully.");

    } catch (error) {
      console.error("DELETE CANDIDATES ERROR:", error);

      alert(
        error.message ||
        "Some candidates could not be deleted. Check Flask terminal."
      );

    } finally {
      setDeleting(false);
    }
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-green-950 to-emerald-900 p-10">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-5xl font-bold text-white">
          Delete Candidates
        </h1>

        <p className="text-gray-300 mt-2">
          Select candidates and remove them from SmartRecruit CRM.
        </p>
      </div>

      {/* ACTION BAR */}
      <div className="flex flex-wrap gap-4 mb-8">

        {/* Select All */}
        <button
          onClick={handleSelectAll}
          disabled={candidates.length === 0 || deleting}
          className="px-6 py-3 bg-white/10 border border-white/20 rounded-xl text-white hover:bg-white/20 transition disabled:opacity-50"
        >
          {selectedCandidates.length === candidates.length &&
          candidates.length > 0
            ? "Unselect All"
            : "Select All"}
        </button>

        {/* DELETE */}
        <button
          onClick={handleDeleteSelected}
          disabled={
            selectedCandidates.length === 0 || deleting
          }
          className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-xl text-white font-semibold transition disabled:opacity-50"
        >
          {deleting
            ? "Deleting..."
            : `🗑 Delete Selected (${selectedCandidates.length})`}
        </button>

        {/* Back */}
        <Link to="/candidates">
          <button className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-white transition">
            Back
          </button>
        </Link>

      </div>

      {/* LOADING */}
      {loading && (
        <div className="bg-white/10 border border-white/20 rounded-2xl p-10 text-center">
          <p className="text-white text-xl">
            Loading candidates from database...
          </p>
        </div>
      )}

      {/* NO CANDIDATES */}
      {!loading && candidates.length === 0 && (
        <div className="bg-white/10 border border-white/20 rounded-2xl p-10 text-center">
          <p className="text-gray-300 text-xl">
            No candidates found in database.
          </p>
        </div>
      )}

      {/* CANDIDATES */}
      {!loading && candidates.length > 0 && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {candidates.map((candidate) => {

            const isSelected =
              selectedCandidates.includes(candidate.id);

            return (
              <div
                key={candidate.id}
                className={`relative bg-white/10 backdrop-blur-xl border rounded-2xl p-6 transition-all duration-300 ${
                  isSelected
                    ? "border-red-500 bg-red-500/10"
                    : "border-white/20"
                }`}
              >

                {/* CHECKBOX */}
                <div className="absolute top-5 right-5">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() =>
                      handleSelect(candidate.id)
                    }
                    disabled={deleting}
                    className="w-5 h-5 cursor-pointer"
                  />
                </div>

                {/* NAME */}
                <h2 className="text-2xl font-bold text-white pr-8">
                  {candidate.name}
                </h2>

                {/* EMAIL */}
                <p className="text-gray-300 mt-4">
                  ✉️ {candidate.email}
                </p>

                {/* PHONE */}
                <p className="text-gray-300 mt-2">
                  📞 {candidate.phone}
                </p>

                {/* EXPERIENCE */}
                <p className="text-gray-300 mt-2">
                  💼 Experience:{" "}
                  {candidate.experience || "N/A"}
                </p>

                {/* EDUCATION */}
                <p className="text-gray-300 mt-2">
                  🎓 Education:{" "}
                  {candidate.education || "N/A"}
                </p>

                {/* SKILLS */}
                <p className="text-emerald-400 mt-2">
                  🛠 Skills:{" "}
                  {candidate.skills || "N/A"}
                </p>

                {/* STATUS */}
                <p className="text-gray-300 mt-2">
                  📌 Status:{" "}
                  {candidate.status || "Applied"}
                </p>

                {/* SELECTED */}
                {isSelected && (
                  <div className="mt-5 text-red-400 font-semibold">
                    ✓ Selected for deletion
                  </div>
                )}

              </div>
            );
          })}

        </div>
      )}

    </div>
  );
}

export default DeleteCandidate;