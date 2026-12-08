import re
import math
from collections import Counter


# =========================================================
# CLEAN TEXT
# =========================================================

def clean_text(text):

    if not text:
        return ""

    text = text.lower()

    text = re.sub(
        r"[^a-zA-Z0-9+#.\s]",
        " ",
        text
    )

    text = re.sub(
        r"\s+",
        " ",
        text
    )

    return text.strip()


# =========================================================
# TOKENIZE
# =========================================================

def tokenize(text):

    text = clean_text(text)

    return text.split()


# =========================================================
# COSINE SIMILARITY
# =========================================================

def cosine_similarity(text1, text2):

    words1 = tokenize(text1)
    words2 = tokenize(text2)

    if not words1 or not words2:
        return 0.0

    vector1 = Counter(words1)
    vector2 = Counter(words2)

    common_words = set(
        vector1.keys()
    ).intersection(
        vector2.keys()
    )

    if not common_words:
        return 0.0

    dot_product = sum(
        vector1[word] * vector2[word]
        for word in common_words
    )

    magnitude1 = math.sqrt(
        sum(
            value ** 2
            for value in vector1.values()
        )
    )

    magnitude2 = math.sqrt(
        sum(
            value ** 2
            for value in vector2.values()
        )
    )

    if magnitude1 == 0 or magnitude2 == 0:
        return 0.0

    similarity = (
        dot_product /
        (magnitude1 * magnitude2)
    )

    # Keep value between 0 and 1
    similarity = max(
        0.0,
        min(
            similarity,
            1.0
        )
    )

    return round(
        similarity,
        4
    )