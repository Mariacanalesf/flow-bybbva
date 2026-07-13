// Banner de cookies · RGPD + Google Consent Mode v2
// El valor "default" (denegado) ya se establece en el <head> de cada página
// antes de cargar cualquier script de analítica/publicidad. Este archivo
// solo gestiona la interacción del usuario y actualiza el consentimiento.

(function () {
  const STORAGE_KEY = 'flow_cookie_consent';
  const banner = document.getElementById('cookieBanner');
  if (!banner) return;

  function gtagUpdate(consent) {
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag('consent', 'update', consent);
  }

  function applyStoredConsent() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      banner.hidden = false;
      return;
    }
    const consent = JSON.parse(stored);
    gtagUpdate(consent);
  }

  function saveConsent(consent) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    gtagUpdate(consent);
    banner.hidden = true;
  }

  const acceptAllBtn = document.getElementById('cookieAcceptAll');
  const rejectAllBtn = document.getElementById('cookieRejectAll');
  const customizeBtn = document.getElementById('cookieCustomize');

  if (acceptAllBtn) {
    acceptAllBtn.addEventListener('click', () => {
      saveConsent({
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted',
        analytics_storage: 'granted',
      });
    });
  }

  if (rejectAllBtn) {
    rejectAllBtn.addEventListener('click', () => {
      saveConsent({
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
      });
    });
  }

  if (customizeBtn) {
    customizeBtn.addEventListener('click', () => {
      window.location.href = 'politica-cookies.html';
    });
  }

  applyStoredConsent();
})();
