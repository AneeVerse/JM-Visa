// src/lib/imagekit.js

export const IMAGEKIT_ENDPOINT =
  process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT || 'https://ik.imagekit.io/k2gejsir0/public';

const ENABLE_IMAGEKIT = process.env.NEXT_PUBLIC_ENABLE_IMAGEKIT !== 'false';
const ENABLE_IMAGEKIT_VIDEOS = process.env.NEXT_PUBLIC_ENABLE_IMAGEKIT_VIDEOS === 'true';

/**
 * Converts a local asset path to an optimized ImageKit URL.
 * Falls back to codebase path if ImageKit is disabled or unavailable.
 * @param {string} path - Local path like "/images/landmarks/Sydney.webp"
 * @param {string} [transformations] - Optional ImageKit transformation string, e.g. "w-600,q-80,f-auto"
 * @returns {string} - Full ImageKit URL or local path fallback
 */
export function getImageKitUrl(path, transformations = '') {
  if (!path || typeof path !== 'string') return path || '';
  if (!ENABLE_IMAGEKIT || !IMAGEKIT_ENDPOINT || path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const encodedPath = cleanPath
    .split('/')
    .map((segment) => encodeURIComponent(decodeURIComponent(segment)))
    .join('/');
  const tr = transformations ? `?tr=${transformations.replace(/,/g, '%2C')}` : '';
  return `${IMAGEKIT_ENDPOINT}${encodedPath}${tr}`;
}

/**
 * Converts a video path to an ImageKit video streaming URL.
 * Defaults to local codebase asset because ImageKit free plan limits video transformations.
 * @param {string} path - Local video path like "/videos/vid1.mp4"
 * @returns {string} - Full ImageKit streaming URL or local path
 */
export function getImageKitVideoUrl(path) {
  if (!path || typeof path !== 'string') return path || '';
  if (!ENABLE_IMAGEKIT_VIDEOS || !IMAGEKIT_ENDPOINT || path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const encodedPath = cleanPath
    .split('/')
    .map((segment) => encodeURIComponent(decodeURIComponent(segment)))
    .join('/');
  return `${IMAGEKIT_ENDPOINT}${encodedPath}`;
}

