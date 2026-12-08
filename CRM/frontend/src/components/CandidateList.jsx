import { useEffect, useState } from "react";
import CandidateCard from "../components/CandidateCard";

function CandidateList() {

  const [candidates, setCandidates] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  // =========================================================
  // FETCH CANDIDATES
  // =========================================================

  useEffect(() => {

    fetchCandidates();

  }, []);


  const fetchCandidates = async () => {

    try {

      const response = await fetch(
        "http://127.0.0.1:5000/api/candidates"
      );


      const data = await response.json();


      console.log(
        "CANDIDATES FROM BACKEND:",
        data
      );


      if (data.success) {

        setCandidates(
          data.candidates || []
        );

      } else {

        setError(
          data.message ||
          "Failed to load candidates."
        );

      }

    } catch (err) {

      console.error(
        "FETCH CANDIDATES ERROR:",
        err
      );


      setError(
        "Cannot connect to backend. Make sure Flask is running."
      );

    } finally {

      setLoading(false);

    }

  };


  // =========================================================
  // SEARCH CANDIDATES
  // =========================================================

  const filteredCandidates =
    candidates.filter((candidate) => {

      const search =
        searchTerm
          .toLowerCase()
          .trim();


      // Show everyone when search is empty
      if (!search) {
        return true;
      }


      return (

        (candidate.name || "")
          .toLowerCase()
          .includes(search)

        ||

        (candidate.email || "")
          .toLowerCase()
          .includes(search)

        ||

        (candidate.phone || "")
          .toLowerCase()
          .includes(search)

        ||

        (candidate.skills || "")
          .toLowerCase()
          .includes(search)

        ||

        (candidate.education || "")
          .toLowerCase()
          .includes(search)

        ||

        (candidate.status || "")
          .toLowerCase()
          .includes(search)

      );

    });


  // =========================================================
  // UI
  // =========================================================

  return (

    <div className="min-h-screen bg-gradient-to-br from-black via-green-950 to-emerald-900 p-10">


      <div className="max-w-7xl mx-auto">


        {/* ===================================================
            HEADER
        =================================================== */}

        <div className="mb-8">

          <h1 className="text-5xl font-bold text-white">

            Candidates

          </h1>


          <p className="text-gray-300 mt-3">

            View and search all candidates

          </p>

        </div>


        {/* ===================================================
            SEARCH BAR
        =================================================== */}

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


            {/* CLEAR BUTTON */}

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

          {!loading && !error && (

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

          )}

        </div>


        {/* ===================================================
            LOADING
        =================================================== */}

        {loading && (

          <p className="text-white text-center text-xl">

            Loading candidates...

          </p>

        )}


        {/* ===================================================
            ERROR
        =================================================== */}

        {!loading && error && (

          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6">

            <p className="text-red-400 text-center text-xl">

              {error}

            </p>

          </div>

        )}


        {/* ===================================================
            NO CANDIDATES
        =================================================== */}

        {!loading &&
          !error &&
          candidates.length === 0 && (

            <div className="bg-white/10 border border-white/20 rounded-2xl p-8 text-center">

              <p className="text-gray-300 text-xl">

                No candidates found in database.

              </p>

            </div>

          )}


        {/* ===================================================
            NO SEARCH RESULTS
        =================================================== */}

        {!loading &&
          !error &&
          candidates.length > 0 &&
          filteredCandidates.length === 0 && (

            <div className="bg-white/10 border border-white/20 rounded-2xl p-10 text-center">

              <p className="text-gray-300 text-xl">

                No candidates match

                {" "}

                <span className="text-emerald-400 font-semibold">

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


        {/* ===================================================
            CANDIDATE CARDS
        =================================================== */}

        {!loading &&
          !error &&
          filteredCandidates.length > 0 && (

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

              {filteredCandidates.map(
                (candidate) => (

                  <CandidateCard
                    key={candidate.id}
                    candidate={{

                      id: candidate.id,

                      // Backend already returns "name"
                      name: candidate.name,

                      email:
                        candidate.email,

                      phone:
                        candidate.phone,

                      // CandidateCard expects position
                      position:
                        candidate.education,

                      // Convert skills string to array
                      skills:
                        candidate.skills
                          ? candidate.skills
                              .split(",")
                              .map(
                                (skill) =>
                                  skill.trim()
                              )
                          : [],

                    }}
                  />

                )
              )}

            </div>

          )}

      </div>

    </div>

  );

}

export default CandidateList;