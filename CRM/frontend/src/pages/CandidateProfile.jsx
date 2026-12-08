import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function CandidateProfile() {

  const [candidates, setCandidates] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  // =========================================================
  // GET ALL CANDIDATES + COSINE MATCHES
  // =========================================================

  useEffect(() => {

    const fetchCandidates = async () => {

      try {

        // =====================================================
        // GET CANDIDATES
        // =====================================================

        const response = await fetch(
          "http://127.0.0.1:5000/api/candidates"
        );

        const data = await response.json();

        if (!response.ok || !data.success) {

          throw new Error(
            data.message ||
            "Failed to load candidates."
          );

        }


        const candidatesFromDB =
          data.candidates || [];


        // =====================================================
        // GET COSINE MATCHES FOR EVERY CANDIDATE
        // =====================================================

        const candidatesWithMatches =
          await Promise.all(

            candidatesFromDB.map(
              async (candidate) => {

                try {

                  const matchResponse =
                    await fetch(
                      `http://127.0.0.1:5000/api/candidates/${candidate.id}/matches`
                    );


                  const matchData =
                    await matchResponse.json();


                  if (
                    matchResponse.ok &&
                    matchData.success
                  ) {

                    return {

                      ...candidate,

                      job_matches:
                        matchData.job_matches || []

                    };

                  }


                  return {

                    ...candidate,

                    job_matches: []

                  };

                } catch (matchError) {

                  console.error(
                    `MATCH ERROR FOR CANDIDATE ${candidate.id}:`,
                    matchError
                  );


                  return {

                    ...candidate,

                    job_matches: []

                  };

                }

              }
            )

          );


        setCandidates(
          candidatesWithMatches
        );


      } catch (error) {

        console.error(
          "CANDIDATE PROFILE ERROR:",
          error
        );


        setError(
          error.message ||
          "Cannot connect to Flask backend."
        );

      } finally {

        setLoading(false);

      }

    };


    fetchCandidates();

  }, []);


  // =========================================================
  // SEARCH CANDIDATES
  // =========================================================

  const filteredCandidates =
    candidates.filter((candidate) => {

      const search =
        searchTerm
          .toLowerCase()
          .trim();


      // Show all candidates when search is empty

      if (!search) {

        return true;

      }


      return (

        // NAME

        (candidate.name || "")
          .toLowerCase()
          .includes(search)


        ||

        // EMAIL

        (candidate.email || "")
          .toLowerCase()
          .includes(search)


        ||

        // PHONE

        (candidate.phone || "")
          .toLowerCase()
          .includes(search)


        ||

        // SKILLS

        (candidate.skills || "")
          .toLowerCase()
          .includes(search)


        ||

        // EDUCATION

        (candidate.education || "")
          .toLowerCase()
          .includes(search)


        ||

        // STATUS

        (candidate.status || "")
          .toLowerCase()
          .includes(search)

      );

    });


  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {

    return (

      <div className="min-h-screen bg-gradient-to-br from-black via-green-950 to-emerald-900 flex items-center justify-center">

        <p className="text-white text-xl">

          Loading candidate profiles...

        </p>

      </div>

    );

  }


  // =========================================================
  // ERROR
  // =========================================================

  if (error) {

    return (

      <div className="min-h-screen bg-gradient-to-br from-black via-green-950 to-emerald-900 p-10">

        <div className="max-w-6xl mx-auto">


          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6">

            <p className="text-red-400 text-lg">

              {error}

            </p>

          </div>


          <Link to="/dashboard">

            <button className="mt-6 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-white">

              ← Back to Dashboard

            </button>

          </Link>

        </div>

      </div>

    );

  }


  // =========================================================
  // MAIN UI
  // =========================================================

  return (

    <div className="min-h-screen bg-gradient-to-br from-black via-green-950 to-emerald-900 p-10">

      <div className="max-w-7xl mx-auto">


        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="mb-8">

          <h1 className="text-5xl font-bold text-white">

            Candidate Profiles

          </h1>


          <p className="text-gray-300 mt-3">

            All candidates and their job matching results

          </p>

        </div>


        {/* =====================================================
            SEARCH BAR
        ===================================================== */}

        <div className="mb-8">

          <div className="relative">

            <input
              type="text"
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              placeholder="🔍 Search candidates by name, email, phone, skills..."
              className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-6 py-4 pr-12 text-white placeholder-gray-400 outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
            />


            {/* CLEAR SEARCH */}

            {searchTerm && (

              <button
                onClick={() =>
                  setSearchTerm("")
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white text-xl"
              >

                ×

              </button>

            )}

          </div>


          {/* SEARCH COUNT */}

          <p className="text-gray-400 text-sm mt-3">

            Showing{" "}

            <span className="text-emerald-400 font-semibold">

              {filteredCandidates.length}

            </span>

            {" "}of{" "}

            <span className="text-white">

              {candidates.length}

            </span>

            {" "}candidates

          </p>

        </div>


        {/* =====================================================
            NO CANDIDATES
        ===================================================== */}

        {candidates.length === 0 && (

          <div className="bg-white/10 border border-white/20 rounded-2xl p-10 text-center">

            <p className="text-gray-300 text-xl">

              No candidates found in database.

            </p>

          </div>

        )}


        {/* =====================================================
            NO SEARCH RESULTS
        ===================================================== */}

        {candidates.length > 0 &&
          filteredCandidates.length === 0 && (

            <div className="bg-white/10 border border-white/20 rounded-2xl p-10 text-center">

              <p className="text-gray-300 text-xl">

                No candidates match{" "}

                <span className="text-emerald-400">

                  "{searchTerm}"

                </span>

              </p>


              <button
                onClick={() =>
                  setSearchTerm("")
                }
                className="mt-5 px-5 py-2 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-white transition"
              >

                Clear Search

              </button>

            </div>

          )}


        {/* =====================================================
            CANDIDATES
        ===================================================== */}

        <div className="space-y-8">

          {filteredCandidates.map(
            (candidate) => (

              <div
                key={candidate.id}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8"
              >


                {/* =================================================
                    CANDIDATE HEADER
                ================================================= */}

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                  <div>

                    <h2 className="text-3xl font-bold text-white">

                      {candidate.name}

                    </h2>


                    <p className="text-gray-300 mt-2">

                      ✉️ {candidate.email}

                    </p>


                    <p className="text-gray-300 mt-1">

                      📞 {candidate.phone}

                    </p>

                  </div>


                  <div className="text-left md:text-right">

                    <p className="text-gray-400 text-sm">

                      Status

                    </p>


                    <p className="text-emerald-400 font-semibold">

                      {candidate.status || "Applied"}

                    </p>

                  </div>

                </div>


                {/* =================================================
                    CANDIDATE DETAILS
                ================================================= */}

                <div className="grid md:grid-cols-3 gap-4 mt-6">


                  {/* EXPERIENCE */}

                  <div className="bg-black/20 rounded-xl p-4">

                    <p className="text-gray-400 text-sm">

                      Experience

                    </p>


                    <p className="text-white mt-1">

                      {candidate.experience ||
                       "Fresher"}

                    </p>

                  </div>


                  {/* EDUCATION */}

                  <div className="bg-black/20 rounded-xl p-4">

                    <p className="text-gray-400 text-sm">

                      Education

                    </p>


                    <p className="text-white mt-1">

                      {candidate.education ||
                       "N/A"}

                    </p>

                  </div>


                  {/* SKILLS */}

                  <div className="bg-black/20 rounded-xl p-4">

                    <p className="text-gray-400 text-sm">

                      Skills

                    </p>


                    <p className="text-emerald-400 mt-1">

                      {candidate.skills ||
                       "N/A"}

                    </p>

                  </div>

                </div>


                {/* =================================================
                    JOB MATCH RESULTS
                ================================================= */}

                <div className="mt-8">

                  <h3 className="text-2xl font-bold text-white mb-5">

                    Job Match Results

                  </h3>


                  {candidate.job_matches &&
                   candidate.job_matches.length > 0 ? (

                    <div className="space-y-5">

                      {candidate.job_matches.map(
                        (match, index) => {

                          const percentage =
                            Math.min(
                              Math.max(
                                Number(
                                  match.similarity_percentage
                                ) || 0,
                                0
                              ),
                              100
                            );


                          return (

                            <div
                              key={`${candidate.id}-${index}`}
                              className="bg-black/20 border border-white/10 rounded-2xl p-6"
                            >


                              {/* JOB + PERCENTAGE */}

                              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                                <div>

                                  <p className="text-gray-500 text-sm">

                                    Match #{index + 1}

                                  </p>


                                  <h4 className="text-2xl font-bold text-white mt-1">

                                    {match.job_title ||
                                     "Unknown Job"}

                                  </h4>

                                </div>


                                <div className="md:text-right">

                                  <p className="text-4xl font-bold text-emerald-400">

                                    {percentage.toFixed(2)}%

                                  </p>


                                  <p className="text-gray-400 text-sm">

                                    Cosine Similarity

                                  </p>

                                </div>

                              </div>


                              {/* PROGRESS BAR */}

                              <div className="mt-5">

                                <div className="w-full h-3 bg-black/50 rounded-full overflow-hidden">

                                  <div
                                    className="h-full bg-emerald-500 rounded-full transition-all duration-700"
                                    style={{
                                      width:
                                        `${percentage}%`
                                    }}
                                  />

                                </div>

                              </div>


                              {/* PRIORITY + DEMAND */}

                              <div className="flex flex-wrap gap-10 mt-5">


                                <div>

                                  <p className="text-gray-500 text-sm">

                                    Priority

                                  </p>


                                  <p className="text-white font-semibold">

                                    {match.priority ??
                                     "N/A"}

                                  </p>

                                </div>


                                <div>

                                  <p className="text-gray-500 text-sm">

                                    Demand

                                  </p>


                                  <p className="text-white font-semibold">

                                    {match.demand ??
                                     "N/A"}

                                  </p>

                                </div>


                                <div>

                                  <p className="text-gray-500 text-sm">

                                    Similarity Score

                                  </p>


                                  <p className="text-white font-semibold">

                                    {Number(
                                      match.similarity ||
                                      0
                                    ).toFixed(4)}

                                  </p>

                                </div>

                              </div>


                              {/* REQUIRED SKILLS */}

                              <div className="mt-5">

                                <p className="text-gray-500 text-sm">

                                  Required Skills

                                </p>


                                <p className="text-gray-300 mt-1">

                                  {match.required_skills ||
                                   "N/A"}

                                </p>

                              </div>

                            </div>

                          );

                        }
                      )}

                    </div>

                  ) : (

                    <div className="bg-black/20 border border-white/10 rounded-xl p-5">

                      <p className="text-gray-400">

                        No cosine similarity results
                        available for this candidate.

                      </p>

                    </div>

                  )}

                </div>

              </div>

            )
          )}

        </div>


        {/* =====================================================
            BACK BUTTON
        ===================================================== */}

        <div className="mt-10">

          <Link to="/dashboard">

            <button className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-white">

              ← Back to Dashboard

            </button>

          </Link>

        </div>

      </div>

    </div>

  );

}

export default CandidateProfile;