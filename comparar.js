// Cada idioma es su página (`/vs-….html` y `/en/vs-….html`), como la portada:
// con los dos en una, Google solo veía el español. La inglesa la genera
// `Analyzer/scripts/build_web_en.py`: no la edites a mano.
var PAGE_LANG = document.documentElement.lang;
function irA(lang) {
  var pagina = location.pathname.split('/').pop();
  return (lang === 'en' ? '/en/' : '/') + pagina + location.hash;
}
function setLang(lang) {
  try { localStorage.setItem('lang', lang); } catch (e) {}
  if (lang !== PAGE_LANG) location.href = irA(lang);
}
(function () {
  if (PAGE_LANG !== 'es') return;
  // Los enlaces de antes (`?lang=en`).
  var url = new URLSearchParams(location.search).get('lang');
  if (url === 'en') return location.replace(irA('en'));
  if (url === 'es') return;
  var guardado = null;
  try { guardado = localStorage.getItem('lang'); } catch (e) {}
  // Un navegador en inglés sin preferencia guardada va a la inglesa, pero
  // nunca un buscador: indexaría la española como si no existiera.
  var bot = /bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent);
  if (guardado === 'en' ||
      (!guardado && !bot && (navigator.language || 'es').slice(0, 2) === 'en')) {
    location.replace(irA('en'));
  }
})();
