import re
import spacy

from spacy.matcher import PhraseMatcher

from services.skills_db import SKILLS

nlp = spacy.load("en_core_web_sm")

matcher = PhraseMatcher(nlp.vocab, attr="LOWER")

patterns = [nlp.make_doc(skill) for skill in SKILLS]

matcher.add("SKILLS", patterns)


def parse_resume(text):

    doc = nlp(text)

    email = None
    phone = None

    emails = re.findall(r'[\w\.-]+@[\w\.-]+', text)

    phones = re.findall(r'\+?\d[\d\s\-]{8,15}', text)

    if emails:
        email = emails[0]

    if phones:
        phone = phones[0]

    skills = set()

    matches = matcher(doc)

    for match_id, start, end in matches:

        span = doc[start:end]

        skills.add(span.text)

    return {
        "email": email,
        "phone": phone,
        "skills": sorted(skills)
    }