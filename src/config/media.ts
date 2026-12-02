/**
 * Media base URL helper.
 * Leave VITE_AUDIO_BASE_URL empty to serve from local `public/audio/`.
 * Set VITE_AUDIO_BASE_URL=https://your-r2-domain.r2.dev when offloading audio to Cloudflare R2.
 */
const rawBase = (import.meta.env.VITE_AUDIO_BASE_URL as string | undefined) ?? '';
const cleanBase = rawBase.replace(/\/+$/, '');

export function getAudioUrl(relativeAudioPath: string): string {
  const normalized = relativeAudioPath.startsWith('/')
    ? relativeAudioPath
    : `/${relativeAudioPath}`;
  return cleanBase ? `${cleanBase}${normalized}` : normalized;
}
