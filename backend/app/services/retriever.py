"""
RAG Retrieval Service
──────────────────────
Retrieves relevant CDAX knowledge chunks for a given query using
keyword-overlap scoring. The retriever interface is intentionally
kept abstract so it can be swapped for a vector database (e.g.
ChromaDB, Pinecone) without changing the router or Gemini service.
"""

from app.knowledge.cdax_knowledge_base import KNOWLEDGE_CHUNKS
from app.models import SourceReference


# ── tuneable constants ────────────────────────────────────────────
TOP_K = 3          # maximum chunks returned per query
MIN_SCORE = 1      # minimum keyword hits required to include a chunk


def _score_chunk(chunk: dict, query_lower: str) -> int:
    """Return the number of keywords from the chunk that appear in the query."""
    return sum(1 for kw in chunk["keywords"] if kw in query_lower)


def retrieve(query: str) -> tuple[str, list[SourceReference]]:
    """
    Score all knowledge chunks against the query and return:
      - context_text : concatenated chunk content for the LLM prompt
      - sources      : list of SourceReference objects for the response

    Returns ("", []) when no relevant chunks are found, signalling
    the router to fall back to the general LLM path.
    """
    query_lower = query.lower()

    scored = [
        (chunk, _score_chunk(chunk, query_lower))
        for chunk in KNOWLEDGE_CHUNKS
    ]

    relevant = sorted(
        [(c, s) for c, s in scored if s >= MIN_SCORE],
        key=lambda x: x[1],
        reverse=True,
    )[:TOP_K]

    if not relevant:
        return "", []

    context_parts: list[str] = []
    sources: list[SourceReference] = []

    for chunk, _ in relevant:
        context_parts.append(
            f"[{chunk['section']} — {chunk['title']}]\n{chunk['content']}"
        )
        sources.append(
            SourceReference(title=chunk["title"], section=chunk["section"])
        )

    return "\n\n".join(context_parts), sources
