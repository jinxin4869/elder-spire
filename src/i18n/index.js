import { ja } from './ja.js';
import { en } from './en.js';

const DICTIONARIES = { ja, en };
const LANG_STORAGE_KEY = 'elder_spire_lang';

export function loadInitialLang() {
  if (typeof window === 'undefined') return 'ja';
  const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
  return saved === 'en' ? 'en' : 'ja';
}

export function saveLang(lang) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  }
}

export function t(lang, path, params = {}) {
  const dict = DICTIONARIES[lang] || DICTIONARIES.ja;
  const value = path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), dict);
  if (typeof value !== 'string') return path;

  return value.replace(/\{(\w+)\}/g, (_, key) =>
    params[key] !== undefined ? String(params[key]) : `{${key}}`
  );
}
