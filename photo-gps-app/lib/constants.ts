/**
 * Configuration constants for the application
 */

// Image processing configuration
export const IMAGE_CONFIG = {
  // Upload constraints
  MAX_UPLOAD_SIZE_MB: 4,
  MAX_UPLOAD_SIZE_BYTES: 4 * 1024 * 1024,

  // Image compression
  TARGET_SIZE_MB: 3.5,
  TARGET_SIZE_BYTES: 3.5 * 1024 * 1024,
  COMPRESSION_QUALITY: 70,
  COMPRESSION_QUALITY_HIGH: 80,

  // Image dimensions
  FULL_IMAGE_SIZE: 600,
  CROPPED_IMAGE_SIZE: 400,
  THUMBNAIL_SIZE: 800,
} as const

// API timeouts
export const API_TIMEOUTS = {
  DEFAULT_TIMEOUT_MS: 10000,
  RAILWAY_TIMEOUT_MS: 60000,
  UPLOAD_TIMEOUT_MS: 30000,
  // /verify-urls compares a photo against the whole catalogue; the first search
  // after a pan-py restart also downloads/analyses every photo. Kept under the
  // 60s Vercel maxDuration of the /similar route.
  VERIFY_URLS_TIMEOUT_MS: 55000,
} as const

// Identification (/api/photos/[id]/similar)
export const IDENTIFICATION = {
  // Max photos sent to pan-py /verify-urls (must stay <= pan-py MAX_VERIFY_URL_CANDIDATES).
  MAX_VERIFY_CANDIDATES: 5000,
  // Max results returned to the client (same-individual matches and candidates
  // to verify are always kept).
  MAX_RESULTS: 100,
  // "Candidats à vérifier": best overlap of the spot patterns (pan-py spot_score),
  // shown for a human to confirm. On 302 dated re-captures the right animal was in
  // the top 5 for 256 (vs 202 when ranked by strip_inliers).
  MAX_TO_VERIFY: 5,
  // Below this, the spot patterns clearly differ. It only hides hopeless candidates:
  // different animals often score above it.
  MIN_SPOT_SCORE: 0.5,
  // Used instead when pan-py returns no spot_score: below this, a straightened
  // match is noise (RANSAC needs 4 points).
  MIN_STRIP_INLIERS: 5,
} as const

// Pagination
export const PAGINATION = {
  PHOTOS_PER_PAGE: 20,
  INFINITE_SCROLL_THRESHOLD: 0.8,
} as const

// Map photo limits
export const MAP_PHOTO_LIMITS = [20, 50, 100, 200, 500] as const

// YOLO/Crop detection
export const CROP_DETECTION = {
  MIN_CONFIDENCE: 0.5,
  HIGH_CONFIDENCE: 0.7,
  ENABLED: true,
} as const

// File validation
export const FILE_VALIDATION = {
  ALLOWED_IMAGE_TYPES: ["image/jpeg", "image/jpg", "image/png", "image/webp"],
  MAX_TITLE_LENGTH: 200,
  MAX_DESCRIPTION_LENGTH: 2000,
  MAX_NAME_LENGTH: 100,
} as const

// Storage
export const STORAGE = {
  CACHE_DURATION_HOURS: 24,
  CACHE_DURATION_MS: 24 * 60 * 60 * 1000,
} as const

// Authentication
export const AUTH = {
  MIN_PASSWORD_LENGTH: 12,
  SESSION_MAX_AGE_DAYS: 30,
  SESSION_MAX_AGE_SECONDS: 30 * 24 * 60 * 60,
} as const

// Rate Limiting
export const RATE_LIMIT_WINDOWS = {
  FIFTEEN_MINUTES: 15 * 60 * 1000,
  ONE_HOUR: 60 * 60 * 1000,
  ONE_DAY: 24 * 60 * 60 * 1000,
  ONE_MINUTE: 60 * 1000,
} as const

export const RATE_LIMIT_MAX = {
  REGISTER: parseInt(process.env.RATE_LIMIT_REGISTER || "5", 10), // per 15 minutes
  LOGIN: parseInt(process.env.RATE_LIMIT_LOGIN || "10", 10), // per 15 minutes
  UPLOAD_HOURLY: parseInt(process.env.RATE_LIMIT_UPLOAD_HOURLY || "60", 10), // per hour
  UPLOAD_DAILY: parseInt(process.env.RATE_LIMIT_UPLOAD_DAILY || "200", 10), // per day
  MODIFY: parseInt(process.env.RATE_LIMIT_MODIFY || "100", 10), // per hour
  BULK_DELETE: parseInt(process.env.RATE_LIMIT_BULK_DELETE || "20", 10), // per hour
  GLOBAL: parseInt(process.env.RATE_LIMIT_GLOBAL || "200", 10), // per minute
}
