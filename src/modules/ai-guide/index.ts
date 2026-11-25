/**
 * MOD-03: AI Guide Core, Grounded RAG & Translation (PIC: Alfara)
 * Guardrail US-17 & US-32: Answers MUST come only from VERIFIED places with citations;
 * otherwise return an honest fallback ("tidak tahu") instead of hallucinating.
 */
export interface GroundedAnswer {
  answer: string;
  citations: Array<{ placeId: string; placeName: string; lastVerifiedAt: string }>;
  isFallback: boolean;
}

export const ANTI_HALLUCINATION_FALLBACK_ID =
  "Maaf, saya belum memiliki data terverifikasi yang cukup untuk menjawab pertanyaan ini secara akurat.";

export const ANTI_HALLUCINATION_FALLBACK_EN =
  "Sorry, I do not yet have enough verified data to answer this accurately.";

export function buildSafeFallback(locale: "id" | "en"): GroundedAnswer {
  return {
    answer:
      locale === "en"
        ? ANTI_HALLUCINATION_FALLBACK_EN
        : ANTI_HALLUCINATION_FALLBACK_ID,
    citations: [],
    isFallback: true,
  };
}

