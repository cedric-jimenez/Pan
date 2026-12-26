import { IDENTIFICATION } from "@/lib/constants"

interface Candidate {
  isSame?: boolean
  spotScore?: number
  stripInliers?: number
  inliers?: number
}

/** Best candidate first: spot-pattern overlap, then straightened-body inliers. */
export function compareCandidates(a: Candidate, b: Candidate): number {
  return (
    (b.spotScore ?? 0) - (a.spotScore ?? 0) ||
    (b.stripInliers ?? 0) - (a.stripInliers ?? 0) ||
    (b.inliers ?? 0) - (a.inliers ?? 0)
  )
}

/**
 * Photos worth checking by eye, best first, without those already "same individual".
 * When no photo has a spot score (older pan-py), falls back to straightened-body inliers.
 */
export function rankCandidatesToVerify<T extends Candidate>(photos: T[]): T[] {
  const hasSpotScores = photos.some((photo) => (photo.spotScore ?? 0) > 0)
  return photos
    .filter(
      (photo) =>
        !photo.isSame &&
        (hasSpotScores
          ? (photo.spotScore ?? 0) >= IDENTIFICATION.MIN_SPOT_SCORE
          : (photo.stripInliers ?? 0) >= IDENTIFICATION.MIN_STRIP_INLIERS)
    )
    .sort(compareCandidates)
}
