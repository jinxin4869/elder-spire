/**
 * Persistent user experience & audio preferences (BGM/SE volumes, animation speed,
 * and reduced-motion accessibility mode).
 */

export const SETTINGS_STORAGE_KEY = 'elder_spire_settings_v1';

export const DEFAULT_SETTINGS = {
  bgmVolume: 75,
  sfxVolume: 80,
  animSpeed: 'normal', // 'normal' | 'fast'
  reducedMotion: false,
};

function clampVolume(value, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(0, Math.min(100, Math.round(num)));
}

function detectSystemReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export function normalizeSettings(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  return {
    bgmVolume: clampVolume(src.bgmVolume, DEFAULT_SETTINGS.bgmVolume),
    sfxVolume: clampVolume(src.sfxVolume, DEFAULT_SETTINGS.sfxVolume),
    animSpeed: src.animSpeed === 'fast' ? 'fast' : 'normal',
    reducedMotion:
      typeof src.reducedMotion === 'boolean' ? src.reducedMotion : detectSystemReducedMotion(),
  };
}

export function loadSettings(
  storage = typeof window !== 'undefined' ? window.localStorage : null
) {
  if (!storage) return normalizeSettings(null);
  try {
    const raw = storage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return normalizeSettings(null);
    return normalizeSettings(JSON.parse(raw));
  } catch {
    return normalizeSettings(null);
  }
}

export function saveSettings(
  settings,
  storage = typeof window !== 'undefined' ? window.localStorage : null
) {
  const normalized = normalizeSettings(settings);
  if (storage) {
    try {
      storage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // Ignore quota errors
    }
  }
  return normalized;
}

export function updateSettings(
  current,
  patch,
  storage = typeof window !== 'undefined' ? window.localStorage : null
) {
  return saveSettings({ ...normalizeSettings(current), ...(patch || {}) }, storage);
}
