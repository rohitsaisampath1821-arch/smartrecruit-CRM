import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function UploadResume() {

  const [candidates, setCandidates] = useState([]);
  const [candidateId, setCandidateId] = useState("");

  const [file, setFile] = useState(null);

  const [loadingCandidates, setLoadingCandidates] =
    useState(true);

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [extractedText, setExtractedText] =
    useState("");

  const [matches, setMatches] =
    useState([]);


  // =========================================================
  // GET CANDIDATES FROM MYSQL
  // =========================================================

  useEffect(() => {

    const fetchCandidates = async () => {

      try {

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

        setCandidates(
          data.candidates || []
        );

      } catch (error) {

        console.error(
          "CANDIDATES ERROR:",
          error
        );

        setMessage(
          "Cannot load candidates from Flask backend."
        );

      } finally {

        setLoadingCandidates(false);

      }

    };


    fetchCandidates();

  }, []);


  // =========================================================
  // FILE SELECT
  // =========================================================

  const handleFileChange = (e) => {

    const selectedFile =
      e.target.files[0];

    setMessage("");
    setExtractedText("");
    setMatches([]);

    if (!selectedFile) {

      setFile(null);

      return;
    }


    const allowedTypes = [

      "application/pdf",

      "image/png",

      "image/jpeg",

      "image/jpg"

    ];


    if (
      !allowedTypes.includes(
        selectedFile.type
      )
    ) {

      setFile(null);

      setMessage(
        "Please select a PDF, JPG, JPEG or PNG file."
      );

      return;
    }


    setFile(selectedFile);

  };


  // =========================================================
  // UPLOAD + OCR + COSINE MATCHING
  // =========================================================

  const handleUpload = async () => {

    // -------------------------------------------------------
    // CHECK CANDIDATE
    // -------------------------------------------------------

    if (!candidateId) {

      setMessage(
        "Please select a candidate first."
      );

      return;
    }


    // -------------------------------------------------------
    // CHECK FILE
    // -------------------------------------------------------

    if (!file) {

      setMessage(
        "Please select a resume first."
      );

      return;
    }


    setLoading(true);

    setMessage("");

    setExtractedText("");

    setMatches([]);


    try {

      // =====================================================
      // FORM DATA
      // =====================================================

      const formData =
        new FormData();

      formData.append(
        "resume",
        file
      );

      formData.append(
        "candidate_id",
        candidateId
      );


      console.log(
        "Uploading resume for candidate:",
        candidateId
      );


      // =====================================================
      // STEP 1 — OCR
      // =====================================================

      setMessage(
        "Uploading resume and extracting text..."
      );


      const response = await fetch(
        "http://127.0.0.1:5000/api/ocr",
        {
          method: "POST",
          body: formData
        }
      );


      // -----------------------------------------------------
      // HANDLE NON-JSON RESPONSE
      // -----------------------------------------------------

      const responseText =
        await response.text();

      let data;

      try {

        data =
          JSON.parse(responseText);

      } catch {

        console.error(
          "OCR BACKEND RESPONSE:",
          responseText
        );

        throw new Error(
          "Flask returned an invalid response. Check the Flask terminal."
        );

      }


      // =====================================================
      // OCR ERROR
      // =====================================================

      if (
        !response.ok ||
        !data.success
      ) {

        throw new Error(
          data.message ||
          "Resume processing failed."
        );

      }


      // =====================================================
      // SHOW OCR TEXT
      // =====================================================

      setExtractedText(
        data.text ||
        data.extracted_text ||
        ""
      );


      console.log(
        "OCR SUCCESS:",
        data
      );


      // =====================================================
      // CHECK RESUME ID
      // =====================================================

      if (!data.resume_id) {

        throw new Error(
          "Resume uploaded, but Flask did not return a resume ID."
        );

      }


      console.log(
        "Resume ID:",
        data.resume_id
      );


      // =====================================================
      // STEP 2 — COSINE MATCHING
      // =====================================================

      setMessage(
        "Resume extracted. Matching candidate with current jobs..."
      );


      const matchResponse =
        await fetch(
          `http://127.0.0.1:5000/api/match-resume/${data.resume_id}`
        );


      // -----------------------------------------------------
      // HANDLE MATCH RESPONSE
      // -----------------------------------------------------

      const matchResponseText =
        await matchResponse.text();

      let matchData;

      try {

        matchData =
          JSON.parse(
            matchResponseText
          );

      } catch {

        console.error(
          "MATCH BACKEND RESPONSE:",
          matchResponseText
        );

        throw new Error(
          "Job matching backend returned an invalid response."
        );

      }


      // =====================================================
      // MATCH ERROR
      // =====================================================

      if (
        !matchResponse.ok ||
        !matchData.success
      ) {

        throw new Error(
          matchData.message ||
          "Cosine matching failed."
        );

      }


      // =====================================================
      // SAVE MATCHES TO FRONTEND
      // =====================================================

      const jobMatches =
        matchData.matches || [];


      setMatches(
        jobMatches
      );


      console.log(
        "COSINE MATCH RESULTS:",
        jobMatches
      );


      // =====================================================
      // SUCCESS MESSAGE
      // =====================================================

      setMessage(
        `Resume processed successfully. ${jobMatches.length} job match${
          jobMatches.length === 1
            ? ""
            : "es"
        } found.`
      );

    } catch (error) {

      console.error(
        "UPLOAD / OCR / MATCH ERROR:",
        error
      );


      setMessage(
        error.message ||
        "Cannot connect to Flask backend."
      );

    } finally {

      setLoading(false);

    }

  };


  // =========================================================
  // SELECTED CANDIDATE
  // =========================================================

  const selectedCandidate =
    candidates.find(
      (candidate) =>
        String(candidate.id) ===
        String(candidateId)
    );


  // =========================================================
  // UI
  // =========================================================

  return (

    <div className="min-h-screen bg-gradient-to-br from-black via-green-950 to-emerald-900 p-10">


      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="max-w-4xl mx-auto mb-10">

        <h1 className="text-5xl font-bold text-white">

          Resume Upload

        </h1>


        <p className="text-gray-300 mt-3 text-lg">

          Upload a candidate resume and extract information
          automatically using OCR and AI job matching.

        </p>

      </div>


      {/* =====================================================
          MAIN
      ===================================================== */}

      <div className="max-w-4xl mx-auto">


        {/* ===================================================
            UPLOAD CARD
        =================================================== */}

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8">


          <h2 className="text-2xl font-bold text-white mb-6">

            Upload Resume

          </h2>


          {/* =================================================
              CANDIDATE SELECT
          ================================================= */}

          <label className="block mb-6">

            <span className="text-gray-300 mb-2 block">

              Select Candidate

            </span>


            {loadingCandidates ? (

              <div className="w-full p-4 rounded-xl bg-black/30 border border-white/10 text-gray-400">

                Loading candidates...

              </div>

            ) : (

              <select
                value={candidateId}
                onChange={(e) => {

                  setCandidateId(
                    e.target.value
                  );

                  setMessage("");
                  setMatches([]);

                }}
                className="w-full p-4 rounded-xl bg-white text-black cursor-pointer"
              >

                <option value="">

                  -- Select Candidate --

                </option>


                {candidates.map(
                  (candidate) => (

                    <option
                      key={candidate.id}
                      value={candidate.id}
                    >

                      {candidate.name}

                    </option>

                  )
                )}

              </select>

            )}

          </label>


          {/* =================================================
              SELECTED CANDIDATE
          ================================================= */}

          {selectedCandidate && (

            <div className="mb-6 bg-black/30 border border-emerald-500/20 rounded-xl p-4">

              <p className="text-gray-400 text-sm">

                Resume will be uploaded for

              </p>


              <p className="text-emerald-400 font-semibold text-lg mt-1">

                {selectedCandidate.name}

              </p>


              <p className="text-gray-400 text-sm mt-1">

                Candidate ID: {selectedCandidate.id}

              </p>

            </div>

          )}


          {/* =================================================
              FILE INPUT
          ================================================= */}

          <label className="block">

            <span className="text-gray-300 mb-2 block">

              Select Resume

            </span>


            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={handleFileChange}
              className="w-full p-4 rounded-xl bg-white text-black cursor-pointer"
            />

          </label>


          {/* =================================================
              SELECTED FILE
          ================================================= */}

          {file && (

            <div className="mt-5 bg-black/30 border border-white/10 rounded-xl p-4">

              <p className="text-gray-300">

                Selected file:

              </p>


              <p className="text-emerald-400 font-semibold mt-1">

                {file.name}

              </p>


              <p className="text-gray-500 text-sm mt-1">

                {(file.size / 1024 / 1024).toFixed(2)}
                {" "}
                MB

              </p>

            </div>

          )}


          {/* =================================================
              MESSAGE
          ================================================= */}

          {message && (

            <div className="mt-5 p-4 rounded-xl bg-black/30 border border-white/10">

              <p
                className={
                  message.includes(
                    "successfully"
                  )
                    ? "text-emerald-400"
                    : "text-red-400"
                }
              >

                {message}

              </p>

            </div>

          )}


          {/* =================================================
              UPLOAD BUTTON
          ================================================= */}

          <button
            onClick={handleUpload}
            disabled={
              !file ||
              !candidateId ||
              loading
            }
            className="mt-6 w-full py-4 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-white font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
          >

            {loading
              ? "Processing & Matching..."
              : "Upload & Extract"}

          </button>

        </div>


        {/* =================================================
            EXTRACTED TEXT
        ================================================= */}

        {extractedText && (

          <div className="mt-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8">

            <h2 className="text-2xl font-bold text-white mb-5">

              Extracted Resume Text

            </h2>


            <div className="bg-black/40 border border-white/10 rounded-xl p-6">

              <pre className="text-gray-300 whitespace-pre-wrap break-words font-sans leading-relaxed">

                {extractedText}

              </pre>

            </div>

          </div>

        )}


        {/* =================================================
            COSINE MATCH RESULTS
        ================================================= */}

        {matches.length > 0 && (

          <div className="mt-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8">


            <h2 className="text-2xl font-bold text-white mb-6">

              Job Match Results

            </h2>


            <p className="text-gray-400 mb-6">

              Cosine similarity results for{" "}

              <span className="text-emerald-400 font-semibold">

                {selectedCandidate?.name}

              </span>

            </p>


            <div className="space-y-5">

              {matches.map(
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
                      key={`${match.job_id}-${index}`}
                      className="bg-black/20 border border-white/10 rounded-2xl p-6"
                    >


                      {/* JOB + SCORE */}

                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                        <div>

                          <p className="text-gray-500 text-sm">

                            Match #{index + 1}

                          </p>


                          <h3 className="text-2xl font-bold text-white mt-1">

                            {match.job_title}

                          </h3>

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


                      {/* JOB INFORMATION */}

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
                              match.similarity || 0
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

          </div>

        )}


        {/* =================================================
            NO MATCHES
        ================================================= */}

        {!loading &&
         extractedText &&
         matches.length === 0 && (

          <div className="mt-8 bg-white/10 border border-white/20 rounded-2xl p-6">

            <p className="text-gray-400">

              Resume processed, but no matching jobs
              were returned.

            </p>

          </div>

        )}


        {/* =================================================
            BACK BUTTON
        ================================================= */}

        <div className="mt-8">

          <Link to="/dashboard">

            <button className="px-6 py-3 bg-white/10 border border-white/20 rounded-xl text-white hover:bg-white/20 transition">

              ← Back to Dashboard

            </button>

          </Link>

        </div>

      </div>

    </div>

  );
}

export default UploadResume;