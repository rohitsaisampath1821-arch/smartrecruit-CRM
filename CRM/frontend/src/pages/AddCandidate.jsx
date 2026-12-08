import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddCandidate() {
  const navigate = useNavigate();

  const [candidate, setCandidate] = useState({
    full_name: "",
    email: "",
    phone: "",
    experience: "",
    education: "",
    skills: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setCandidate({
      ...candidate,
      [e.target.name]: e.target.value,
    });
  };

  // Submit candidate to Flask
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/candidates",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(candidate),
        }
      );

      const data = await response.json();

      if (data.success) {
        setMessage("✅ Candidate added successfully!");

        // Clear form
        setCandidate({
          full_name: "",
          email: "",
          phone: "",
          experience: "",
          education: "",
          skills: "",
        });

        // Go to candidate list
        setTimeout(() => {
          navigate("/candidate-list");
        }, 1000);
      } else {
        setError(data.message || "Failed to add candidate.");
      }
    } catch (error) {
      console.error("ADD CANDIDATE ERROR:", error);

      setError(
        "❌ Cannot connect to backend. Make sure Flask is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-green-950 to-emerald-900 p-10">

      <div className="max-w-2xl mx-auto">

        {/* Card */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-xl">

          {/* Header */}
          <div className="mb-8">

            <h1 className="text-4xl font-bold text-white">
              Add Candidate
            </h1>

            <p className="text-gray-300 mt-2">
              Add candidate details to SmartRecruit CRM
            </p>

          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="block text-gray-300 mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="full_name"
                placeholder="Candidate Name"
                value={candidate.full_name}
                onChange={handleChange}
                required
                className="w-full p-4 rounded-xl bg-white text-black outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-300 mb-2">
                Email
              </label>

              <input
                type="email"
                name="email"
                placeholder="candidate@gmail.com"
                value={candidate.email}
                onChange={handleChange}
                required
                className="w-full p-4 rounded-xl bg-white text-black outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-gray-300 mb-2">
                Phone
              </label>

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={candidate.phone}
                onChange={handleChange}
                required
                className="w-full p-4 rounded-xl bg-white text-black outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Experience */}
            <div>
              <label className="block text-gray-300 mb-2">
                Experience
              </label>

              <input
                type="text"
                name="experience"
                placeholder="e.g. 2.5 years"
                value={candidate.experience}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-white text-black outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Education */}
            <div>
              <label className="block text-gray-300 mb-2">
                Education
              </label>

              <input
                type="text"
                name="education"
                placeholder="e.g. B.Tech CSE"
                value={candidate.education}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-white text-black outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Skills */}
            <div>
              <label className="block text-gray-300 mb-2">
                Skills
              </label>

              <textarea
                name="skills"
                placeholder="e.g. Python, Flask, React, MySQL"
                value={candidate.skills}
                onChange={handleChange}
                rows="4"
                className="w-full p-4 rounded-xl bg-white text-black outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Success Message */}
            {message && (
              <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-center font-semibold">
                {message}
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="p-4 rounded-xl bg-red-500/20 border border-red-400/30 text-red-300 text-center font-semibold">
                {error}
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-4 pt-3">

              <button
                type="button"
                onClick={() => navigate("/candidates")}
                className="w-1/3 py-4 rounded-xl bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 transition"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="w-2/3 py-4 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-white font-semibold transition disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save Candidate"}
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default AddCandidate;