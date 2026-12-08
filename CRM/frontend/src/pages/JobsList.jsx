import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function JobsList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    required_skills: "",
    priority: 3,
    demand: 3,
    deadline: "",
    status: "Active",
  });

  // =========================================================
  // GET JOBS FROM MYSQL
  // =========================================================

  const fetchJobs = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/jobs"
      );

      const data = await response.json();

      if (data.success) {
        setJobs(data.jobs);
      } else {
        alert(data.message || "Failed to load jobs.");
      }
    } catch (error) {
      console.error("GET JOBS ERROR:", error);
      alert("Cannot connect to Flask backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // =========================================================
  // FORM CHANGE
  // =========================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // =========================================================
  // OPEN ADD FORM
  // =========================================================

  const handleAddJob = () => {
    setEditingJob(null);

    setForm({
      title: "",
      description: "",
      required_skills: "",
      priority: 3,
      demand: 3,
      deadline: "",
      status: "Active",
    });

    setShowForm(true);
  };

  // =========================================================
  // OPEN EDIT FORM
  // =========================================================

  const handleEditJob = (job) => {
    setEditingJob(job);

    setForm({
      title: job.title || "",
      description: job.description || "",
      required_skills: job.required_skills || "",
      priority: job.priority || 3,
      demand: job.demand || 3,
      deadline: job.deadline
        ? job.deadline.substring(0, 10)
        : "",
      status: job.status || "Active",
    });

    setShowForm(true);
  };

  // =========================================================
  // ADD / UPDATE JOB
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.required_skills) {
      alert("Job title and required skills are required.");
      return;
    }

    try {
      const url = editingJob
        ? `http://127.0.0.1:5000/api/jobs/${editingJob.id}`
        : "http://127.0.0.1:5000/api/jobs";

      const method = editingJob ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          priority: Number(form.priority),
          demand: Number(form.demand),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to save job."
        );
      }

      alert(
        editingJob
          ? "Job updated successfully."
          : "Job added successfully."
      );

      setShowForm(false);
      setEditingJob(null);

      fetchJobs();

    } catch (error) {
      console.error("SAVE JOB ERROR:", error);
      alert(error.message);
    }
  };

  // =========================================================
  // DELETE JOB
  // =========================================================

  const handleDelete = async (jobId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:5000/api/jobs/${jobId}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to delete job."
        );
      }

      setJobs((previous) =>
        previous.filter((job) => job.id !== jobId)
      );

    } catch (error) {
      console.error("DELETE JOB ERROR:", error);
      alert(error.message);
    }
  };

  // =========================================================
  // PRIORITY LABEL
  // =========================================================

  const getPriorityLabel = (priority) => {
    if (priority >= 5) return "Critical";
    if (priority >= 4) return "High";
    if (priority >= 3) return "Medium";
    return "Low";
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-green-950 to-emerald-900 p-10">

      {/* HEADER */}

      <div className="max-w-7xl mx-auto">

        <div className="flex flex-wrap justify-between items-center mb-10">

          <div>
            <h1 className="text-5xl font-bold text-white">
              Jobs
            </h1>

            <p className="text-gray-300 mt-3">
              Manage current job openings and recruitment demand.
            </p>
          </div>

          {/* ADMIN ADD BUTTON */}

          <button
            onClick={handleAddJob}
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-white font-semibold transition"
          >
            + Add New Job
          </button>

        </div>


        {/* =================================================
            ADD / EDIT FORM
        ================================================= */}

        {showForm && (

          <div className="mb-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8">

            <h2 className="text-2xl font-bold text-white mb-6">
              {editingJob ? "Edit Job" : "Add New Job"}
            </h2>

            <form
              onSubmit={handleSubmit}
              className="grid md:grid-cols-2 gap-5"
            >

              {/* TITLE */}

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Job Title"
                className="p-4 rounded-xl bg-white text-black"
              />


              {/* REQUIRED SKILLS */}

              <input
                type="text"
                name="required_skills"
                value={form.required_skills}
                onChange={handleChange}
                placeholder="Python, React, SQL, Flask"
                className="p-4 rounded-xl bg-white text-black"
              />


              {/* DESCRIPTION */}

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Job description"
                className="p-4 rounded-xl bg-white text-black md:col-span-2"
                rows="4"
              />


              {/* PRIORITY */}

              <div>

                <label className="text-gray-300 block mb-2">
                  Priority
                </label>

                <select
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                  className="w-full p-4 rounded-xl bg-white text-black"
                >
                  <option value="1">1 - Low</option>
                  <option value="2">2 - Low</option>
                  <option value="3">3 - Medium</option>
                  <option value="4">4 - High</option>
                  <option value="5">5 - Critical</option>
                </select>

              </div>


              {/* DEMAND */}

              <div>

                <label className="text-gray-300 block mb-2">
                  Market Demand
                </label>

                <select
                  name="demand"
                  value={form.demand}
                  onChange={handleChange}
                  className="w-full p-4 rounded-xl bg-white text-black"
                >
                  <option value="1">1 - Very Low</option>
                  <option value="2">2 - Low</option>
                  <option value="3">3 - Medium</option>
                  <option value="4">4 - High</option>
                  <option value="5">5 - Very High</option>
                </select>

              </div>


              {/* DEADLINE */}

              <div>

                <label className="text-gray-300 block mb-2">
                  Application Deadline
                </label>

                <input
                  type="date"
                  name="deadline"
                  value={form.deadline}
                  onChange={handleChange}
                  className="w-full p-4 rounded-xl bg-white text-black"
                />

              </div>


              {/* STATUS */}

              <div>

                <label className="text-gray-300 block mb-2">
                  Status
                </label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full p-4 rounded-xl bg-white text-black"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Closed">Closed</option>
                </select>

              </div>


              {/* BUTTONS */}

              <div className="md:col-span-2 flex gap-4">

                <button
                  type="submit"
                  className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-white font-semibold"
                >
                  {editingJob ? "Update Job" : "Create Job"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-6 py-3 bg-white/10 border border-white/20 rounded-xl text-white"
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        )}


        {/* =================================================
            LOADING
        ================================================= */}

        {loading && (
          <div className="text-center text-white text-xl">
            Loading jobs...
          </div>
        )}


        {/* =================================================
            NO JOBS
        ================================================= */}

        {!loading && jobs.length === 0 && (

          <div className="bg-white/10 border border-white/20 rounded-2xl p-10 text-center">
            <p className="text-gray-300 text-xl">
              No active jobs available.
            </p>
          </div>

        )}


        {/* =================================================
            JOB CARDS
        ================================================= */}

        {!loading && jobs.length > 0 && (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {jobs.map((job) => (

              <div
                key={job.id}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:scale-[1.02] transition"
              >

                {/* TITLE */}

                <div className="flex justify-between items-start">

                  <h2 className="text-2xl font-bold text-white">
                    {job.title}
                  </h2>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      job.status === "Active"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-gray-500/20 text-gray-400"
                    }`}
                  >
                    {job.status}
                  </span>

                </div>


                {/* DESCRIPTION */}

                <p className="text-gray-300 mt-4">
                  {job.description || "No description available."}
                </p>


                {/* SKILLS */}

                <div className="mt-5">

                  <p className="text-gray-400 text-sm mb-2">
                    Required Technical Skills
                  </p>

                  <div className="flex flex-wrap gap-2">

                    {(job.required_skills || "")
                      .split(",")
                      .map((skill, index) => (

                        <span
                          key={index}
                          className="px-3 py-1 bg-emerald-500/10 border border-emerald-400/20 rounded-full text-emerald-400 text-sm"
                        >
                          {skill.trim()}
                        </span>

                      ))}

                  </div>

                </div>


                {/* PRIORITY / DEMAND */}

                <div className="grid grid-cols-2 gap-3 mt-6">

                  <div className="bg-black/30 rounded-xl p-4">

                    <p className="text-gray-400 text-sm">
                      Priority
                    </p>

                    <p className="text-white font-bold mt-1">
                      {getPriorityLabel(job.priority)}
                    </p>

                    <p className="text-emerald-400 text-sm">
                      {job.priority}/5
                    </p>

                  </div>


                  <div className="bg-black/30 rounded-xl p-4">

                    <p className="text-gray-400 text-sm">
                      Demand
                    </p>

                    <p className="text-white font-bold mt-1">
                      {job.demand >= 4
                        ? "High"
                        : job.demand >= 3
                        ? "Medium"
                        : "Low"}
                    </p>

                    <p className="text-emerald-400 text-sm">
                      {job.demand}/5
                    </p>

                  </div>

                </div>


                {/* DEADLINE */}

                <p className="text-gray-400 text-sm mt-5">
                  📅 Deadline:{" "}
                  <span className="text-white">
                    {job.deadline
                      ? new Date(job.deadline).toLocaleDateString()
                      : "Not specified"}
                  </span>
                </p>


                {/* ADMIN ACTIONS */}

                <div className="flex gap-3 mt-6">

                  <button
                    onClick={() => handleEditJob(job)}
                    className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white hover:bg-white/20"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(job.id)}
                    className="flex-1 px-4 py-2 bg-red-600/80 hover:bg-red-700 rounded-xl text-white"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}


        {/* BACK */}

        <div className="mt-10">

          <Link to="/dashboard">

            <button className="px-6 py-3 bg-white/10 border border-white/20 rounded-xl text-white hover:bg-white/20">
              ← Back to Dashboard
            </button>

          </Link>

        </div>

      </div>

    </div>
  );
}

export default JobsList;