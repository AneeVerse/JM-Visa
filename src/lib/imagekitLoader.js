// src/lib/imagekitLoader.js
'use client';

const IMAGEKIT_ENDPOINT =
  process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT || 'https://ik.imagekit.io/k2gejsir0/public';

const ENABLE_IMAGEKIT = process.env.NEXT_PUBLIC_ENABLE_IMAGEKIT !== 'false';

export default function imagekitLoader({ src, width, quality }) {
  const rawSrc = typeof src === 'string' ? src : src?.src || '';

  // If ImageKit is disabled or src is already an absolute external URL, return codebase asset directly
  if (!ENABLE_IMAGEKIT || !IMAGEKIT_ENDPOINT || rawSrc.startsWith('http://') || rawSrc.startsWith('https://')) {
    return rawSrc;
  }

  // Ensure path segments are properly URL-encoded so spaces don't break HTML srcset
  const cleanPath = rawSrc.startsWith('/') ? rawSrc : `/${rawSrc}`;
  const encodedPath = cleanPath
    .split('/')
    .map((segment) => encodeURIComponent(decodeURIComponent(segment)))
    .join('/');

  // Encode commas as %2C so browser srcset parsers don't split "?tr=w-...,q-80,f-auto"
  const trParams = [`w-${width}`, `q-${quality || 80}`, 'f-auto'].join('%2C');

  return `${IMAGEKIT_ENDPOINT}${encodedPath}?tr=${trParams}`;
}

