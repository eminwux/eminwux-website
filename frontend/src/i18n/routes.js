export function localizedPath(path, lang) {
  return lang === 'es' ? `/es${path}` : path;
}

/** @returns {'en' | 'es'} */
export function routeLanguage(path) {
  return path === '/es' || path.startsWith('/es/') ? 'es' : 'en';
}

export function routeAlternates(path) {
  const original = path.replace(/^\/es(?=\/|$)/, '') || '/';
  const languages = /** @type {const} */ (['en', 'es']);
  return languages.map((lang) => ({ lang, href: localizedPath(original, lang) }));
}
