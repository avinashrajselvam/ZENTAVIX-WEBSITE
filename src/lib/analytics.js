export const GA_MEASUREMENT_ID = 'G-PBTQ7ZX3YJ';
export const GA_STREAM_ID = '14970112550';
export const CANONICAL_HOST = 'www.zentavixpvtltd.com';
export const CANONICAL_ORIGIN = `https://${CANONICAL_HOST}`;
export const CONSENT_STORAGE_KEY = 'zentavix_cookie_consent_v1';
export const OPEN_CONSENT_EVENT = 'zentavix:open-cookie-preferences';

const ALLOWED_EVENT_PARAMS = new Set([
  'location',
  'trigger',
  'cta_name',
  'service_category',
  'service_id',
  'source',
  'contact_method',
  'has_budget',
  'interaction_type',
  'platform',
]);

let gaScriptInjected = false;
let gaConfigured = false;
let lastTrackedPath = null;

export function isBrowser() {
  return typeof window !== 'undefined' && typeof document !== 'undefined';
}

export function isAdminPath(pathname = '') {
  return pathname === '/admin' || pathname.startsWith('/admin/');
}

export function isProductionAnalyticsHost() {
  if (!isBrowser()) return false;
  return (
    window.location.protocol === 'https:' &&
    window.location.hostname.toLowerCase() === CANONICAL_HOST
  );
}

export function canTrackPath(pathname) {
  if (!isBrowser()) return false;
  const path = pathname ?? window.location.pathname;
  return isProductionAnalyticsHost() && !isAdminPath(path);
}

export function getStoredConsent() {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.analytics === 'boolean') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveConsentPreference(analyticsGranted) {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify({
        analytics: Boolean(analyticsGranted),
        ads: false,
        updatedAt: new Date().toISOString(),
      })
    );
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

function ensureGtagQueue() {
  if (!isBrowser()) return null;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }
  return window.gtag;
}

function clearGaCookies() {
  if (!isBrowser()) return;
  try {
    const cookies = document.cookie.split(';');
    for (const cookie of cookies) {
      const name = cookie.split('=')[0]?.trim();
      if (name && (name === '_ga' || name.startsWith('_ga_'))) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.${CANONICAL_HOST}`;
      }
    }
  } catch {
    // Ignore cookie access errors
  }
}

export function initializeAnalyticsIfConsented(pathname) {
  if (!canTrackPath(pathname)) return false;

  const consent = getStoredConsent();
  if (!consent?.analytics) return false;

  try {
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;
    const gtag = ensureGtagQueue();
    if (!gtag) return false;

    if (!gaConfigured) {
      gtag('consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
      gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
      gtag('js', new Date());
      gtag('config', GA_MEASUREMENT_ID, {
        send_page_view: false,
        anonymize_ip: true,
      });
      gaConfigured = true;
    } else {
      gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    }

    if (!gaScriptInjected && !document.querySelector(`script[data-ga-id="${GA_MEASUREMENT_ID}"]`)) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
      script.setAttribute('data-ga-id', GA_MEASUREMENT_ID);
      document.head.appendChild(script);
      gaScriptInjected = true;
    }

    return true;
  } catch {
    return false;
  }
}

export function applyConsentChoice(analyticsGranted) {
  saveConsentPreference(analyticsGranted);

  if (!isBrowser()) return;

  if (analyticsGranted) {
    const initialized = initializeAnalyticsIfConsented(window.location.pathname);
    if (initialized) {
      lastTrackedPath = null;
      trackPageView(window.location.pathname, document.title);
    }
  } else {
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
    lastTrackedPath = null;
    if (typeof window.gtag === 'function') {
      try {
        window.gtag('consent', 'update', {
          analytics_storage: 'denied',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
        });
      } catch {
        // Ignore gtag update errors
      }
    }
    clearGaCookies();
  }
}

export function openCookiePreferences() {
  if (!isBrowser()) return;
  window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT));
}

export function trackPageView(pathname, pageTitle) {
  if (!isBrowser()) return;
  if (isAdminPath(pathname)) {
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
    return;
  }
  if (!canTrackPath(pathname)) return;
  if (!initializeAnalyticsIfConsented(pathname)) return;

  const cleanPath = pathname === '/' ? '/' : `/${pathname.replace(/^\/+/, '')}`;
  if (lastTrackedPath === cleanPath) return;

  try {
    window.gtag('event', 'page_view', {
      page_path: cleanPath,
      page_location: `${CANONICAL_ORIGIN}${cleanPath}`,
      page_title: pageTitle || document.title,
    });
    lastTrackedPath = cleanPath;
  } catch {
    // Analytics must never interrupt navigation
  }
}

function sanitizeParams(params = {}) {
  const clean = {};
  for (const [key, value] of Object.entries(params)) {
    if (!ALLOWED_EVENT_PARAMS.has(key)) continue;
    if (value !== undefined && value !== null && value !== '') {
      clean[key] = value;
    }
  }
  return clean;
}

export function trackEvent(eventName, params = {}) {
  if (!isBrowser()) return;
  if (!canTrackPath(window.location.pathname)) return;
  if (!initializeAnalyticsIfConsented(window.location.pathname)) return;

  try {
    window.gtag('event', eventName, sanitizeParams(params));
  } catch {
    // Analytics must never interrupt UX
  }
}
