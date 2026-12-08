from services.cosine_similarity import cosine_similarity


def match_resume_to_jobs(
    resume_text,
    jobs
):

    matches = []

    for job in jobs:

        required_skills = (
            job.get(
                "required_skills"
            ) or ""
        )

        similarity = cosine_similarity(
            resume_text,
            required_skills
        )

        matches.append({

            "job_id":
                job["id"],

            "job_title":
                job["title"],

            "similarity":
                similarity,

            "similarity_percentage":
                round(
                    similarity * 100,
                    2
                ),

            "priority":
                job.get(
                    "priority",
                    1
                ),

            "demand":
                job.get(
                    "demand",
                    1
                ),

            "required_skills":
                required_skills

        })


    # =====================================================
    # RANK JOBS
    # =====================================================

    matches.sort(
        key=lambda x: (
            x["similarity"],
            x["priority"],
            x["demand"]
        ),
        reverse=True
    )

    return matches