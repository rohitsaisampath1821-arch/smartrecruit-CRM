from flask import Blueprint, request, jsonify

import os
import json
import uuid
from datetime import datetime

import fitz
import easyocr
import numpy as np
from PIL import Image
import io


# =========================================================
# BLUEPRINT
# =========================================================

ocr_bp = Blueprint("ocr", __name__)


# =========================================================
# PATHS
# =========================================================

UPLOAD_FOLDER = "uploads"

DATA_FOLDER = "data"

RESUME_JSON_FILE = os.path.join(
    DATA_FOLDER,
    "resumes.json"
)


# =========================================================
# CREATE FOLDERS
# =========================================================

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)

os.makedirs(
    DATA_FOLDER,
    exist_ok=True
)


# =========================================================
# EASY OCR
# =========================================================

print("Loading EasyOCR...")

reader = easyocr.Reader(
    ["en"]
)

print("EasyOCR loaded successfully.")


# =========================================================
# INITIALIZE JSON
# =========================================================

def initialize_json():

    if not os.path.exists(
        RESUME_JSON_FILE
    ):

        with open(
            RESUME_JSON_FILE,
            "w",
            encoding="utf-8"
        ) as file:

            json.dump(
                [],
                file,
                indent=4
            )


# =========================================================
# SAVE RESUME TO JSON
# =========================================================

def save_resume_to_json(
    filename,
    file_path,
    extracted_text,
    candidate_id=None,
    skills=None,
    job_matches=None
):

    initialize_json()

    # -----------------------------------------------------
    # READ EXISTING DATA
    # -----------------------------------------------------

    with open(
        RESUME_JSON_FILE,
        "r",
        encoding="utf-8"
    ) as file:

        content = file.read().strip()

        if content:
            resumes = json.loads(content)
        else:
            resumes = []


    # -----------------------------------------------------
    # GENERATE RESUME ID
    # -----------------------------------------------------

    resume_id = str(
        uuid.uuid4()
    )


    # -----------------------------------------------------
    # CREATE RECORD
    # -----------------------------------------------------

    resume_record = {

        "resume_id": resume_id,

        "candidate_id": candidate_id,

        "filename": filename,

        "file_path": file_path,

        "uploaded_at":
            datetime.now().isoformat(),

        "extracted_text":
            extracted_text,

        "skills":
            skills if skills else [],

        "job_matches":
            job_matches if job_matches else []

    }


    # -----------------------------------------------------
    # ADD RECORD
    # -----------------------------------------------------

    resumes.append(
        resume_record
    )


    # -----------------------------------------------------
    # SAVE
    # -----------------------------------------------------

    with open(
        RESUME_JSON_FILE,
        "w",
        encoding="utf-8"
    ) as file:

        json.dump(
            resumes,
            file,
            indent=4,
            ensure_ascii=False
        )


    return resume_record


# =========================================================
# EASY OCR IMAGE
# =========================================================

def extract_text_from_image(image):

    print(
        "Starting EasyOCR on image..."
    )

    # -----------------------------------------------------
    # RGB
    # -----------------------------------------------------

    image = image.convert(
        "RGB"
    )


    # -----------------------------------------------------
    # RESIZE LARGE IMAGE
    # -----------------------------------------------------

    max_width = 2000

    if image.width > max_width:

        ratio = (
            max_width /
            image.width
        )

        new_height = int(
            image.height *
            ratio
        )

        image = image.resize(
            (
                max_width,
                new_height
            )
        )

        print(
            f"Image resized to "
            f"{max_width}x{new_height}"
        )


    # -----------------------------------------------------
    # PIL → NUMPY
    # -----------------------------------------------------

    image_array = np.array(
        image
    )


    # -----------------------------------------------------
    # EASY OCR
    # -----------------------------------------------------

    results = reader.readtext(
        image_array,
        detail=1,
        paragraph=False
    )


    print(
        "EasyOCR finished."
    )


    # -----------------------------------------------------
    # BUILD TEXT
    # -----------------------------------------------------

    text = ""

    for result in results:

        if len(result) >= 2:

            text += (
                result[1] +
                " "
            )


    return text.strip()


# =========================================================
# OCR API
# =========================================================

@ocr_bp.route(
    "/api/ocr",
    methods=["POST"]
)
def ocr_resume():

    try:

        # =================================================
        # CHECK FILE
        # =================================================

        if "resume" not in request.files:

            return jsonify({

                "success": False,

                "message":
                    "No resume file received."

            }), 400


        file = request.files[
            "resume"
        ]


        if file.filename == "":

            return jsonify({

                "success": False,

                "message":
                    "No file selected."

            }), 400


        print(
            "Received file:",
            file.filename
        )


        # =================================================
        # GET CANDIDATE ID
        # =================================================

        candidate_id = request.form.get(
            "candidate_id"
        )


        if candidate_id:

            try:

                candidate_id = int(
                    candidate_id
                )

            except ValueError:

                return jsonify({

                    "success": False,

                    "message":
                        "Invalid candidate_id."

                }), 400

        else:

            candidate_id = None


        print(
            "Candidate ID:",
            candidate_id
        )


        # =================================================
        # FILE INFORMATION
        # =================================================

        original_filename = (
            file.filename
        )

        filename = (
            original_filename.lower()
        )


        # =================================================
        # CHECK EXTENSION
        # =================================================

        allowed_extensions = (
            ".pdf",
            ".jpg",
            ".jpeg",
            ".png"
        )


        if not filename.endswith(
            allowed_extensions
        ):

            return jsonify({

                "success": False,

                "message":
                    "Unsupported file type. "
                    "Use PDF, JPG, JPEG or PNG."

            }), 400


        # =================================================
        # UNIQUE FILE NAME
        # =================================================

        extension = os.path.splitext(
            original_filename
        )[1].lower()


        unique_filename = (
            str(uuid.uuid4())
            + extension
        )


        file_path = os.path.join(
            UPLOAD_FOLDER,
            unique_filename
        )


        # =================================================
        # SAVE FILE
        # =================================================

        file.save(
            file_path
        )


        print(
            "Resume saved to:",
            file_path
        )


        # =================================================
        # READ FILE
        # =================================================

        with open(
            file_path,
            "rb"
        ) as saved_file:

            file_bytes = (
                saved_file.read()
            )


        extracted_text = ""


        # =================================================
        # PDF
        # =================================================

        if filename.endswith(
            ".pdf"
        ):

            print(
                "Processing PDF..."
            )


            pdf_document = fitz.open(
                stream=file_bytes,
                filetype="pdf"
            )


            print(
                "PDF pages:",
                len(pdf_document)
            )


            # -------------------------------------------------
            # NORMAL PDF TEXT
            # -------------------------------------------------

            for page in pdf_document:

                text = page.get_text()

                if text:

                    extracted_text += (
                        text +
                        "\n"
                    )


            # -------------------------------------------------
            # OCR IF NO TEXT
            # -------------------------------------------------

            if not extracted_text.strip():

                print(
                    "No embedded text found."
                )

                print(
                    "Starting EasyOCR on PDF..."
                )


                for page_number, page in enumerate(
                    pdf_document
                ):

                    print(
                        f"OCR processing page "
                        f"{page_number + 1}/"
                        f"{len(pdf_document)}"
                    )


                    pix = page.get_pixmap(
                        matrix=fitz.Matrix(
                            2,
                            2
                        )
                    )


                    image_bytes = (
                        pix.tobytes(
                            "png"
                        )
                    )


                    image = Image.open(
                        io.BytesIO(
                            image_bytes
                        )
                    )


                    page_text = (
                        extract_text_from_image(
                            image
                        )
                    )


                    extracted_text += (
                        page_text +
                        "\n"
                    )


            pdf_document.close()


        # =================================================
        # IMAGE
        # =================================================

        elif filename.endswith(
            (
                ".jpg",
                ".jpeg",
                ".png"
            )
        ):

            print(
                "Processing image with EasyOCR..."
            )


            image = Image.open(
                io.BytesIO(
                    file_bytes
                )
            )


            extracted_text = (
                extract_text_from_image(
                    image
                )
            )


        # =================================================
        # CLEAN TEXT
        # =================================================

        extracted_text = (
            extracted_text.strip()
        )


        # =================================================
        # NO TEXT
        # =================================================

        if not extracted_text:

            if os.path.exists(
                file_path
            ):

                os.remove(
                    file_path
                )


            return jsonify({

                "success": False,

                "message":
                    "Could not extract any text "
                    "from the resume."

            }), 400


        # =================================================
        # SAVE JSON
        # =================================================

        resume_record = (
            save_resume_to_json(

                filename=
                    original_filename,

                file_path=
                    file_path,

                extracted_text=
                    extracted_text,

                candidate_id=
                    candidate_id,

                skills=
                    [],

                job_matches=
                    []

            )
        )


        # =================================================
        # LOG
        # =================================================

        print(
            "OCR completed successfully."
        )

        print(
            "Candidate ID:",
            candidate_id
        )

        print(
            "Resume ID:",
            resume_record[
                "resume_id"
            ]
        )

        print(
            "Extracted characters:",
            len(
                extracted_text
            )
        )


        # =================================================
        # RESPONSE
        # =================================================

        return jsonify({

            "success": True,

            "message":
                "Resume uploaded and processed successfully.",

            "resume_id":
                resume_record[
                    "resume_id"
                ],

            "candidate_id":
                candidate_id,

            "filename":
                original_filename,

            "file_path":
                file_path,

            "text":
                extracted_text

        }), 200


    # =====================================================
    # ERROR
    # =====================================================

    except Exception as e:

        print(
            "OCR ERROR:",
            str(e)
        )


        return jsonify({

            "success": False,

            "message":
                str(e)

        }), 500