import easyocr
from pdf2image import convert_from_path

reader = easyocr.Reader(['en'])


def extract_text_using_ocr(pdf_path):

    pages = convert_from_path(pdf_path)

    text = ""

    for page in pages:

        results = reader.readtext(page)

        for result in results:
            text += result[1] + " "

    return text