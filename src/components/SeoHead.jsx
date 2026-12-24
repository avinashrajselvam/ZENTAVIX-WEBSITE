import { useEffect } from 'react';

const SITE_URL = 'https://www.zentavixpvtltd.com';
const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function removeHeadTag(selector) {
  document.head.querySelector(selector)?.remove();
}

/**
 * Updates per-route document title, meta description, robots directive,
 * canonical URL, Open Graph, and Twitter Card tags.
 */
export default function SeoHead({
  title,
  description,
  canonicalPath = '/',
  noindex = false,
  ogType = 'website',
  ogTitle,
  ogDescription,
  ogImage = DEFAULT_IMAGE,
  twitterTitle,
  twitterDescription,
  twitterImage = DEFAULT_IMAGE,
}) {
  const normalizedPath = canonicalPath === '/' ? '/' : `/${canonicalPath.replace(/^\/+/, '')}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;

  useEffect(() => {
    if (title) {
      document.title = title;
    }

    if (description) {
      upsertMeta('name', 'description', description);
    }

    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');

    if (noindex) {
      removeHeadTag('link[rel="canonical"]');
      removeHeadTag('meta[property="og:url"]');
    } else {
      upsertCanonical(canonicalUrl);
      upsertMeta('property', 'og:url', canonicalUrl);
    }

    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', 'Zentavix Private Limited');
    upsertMeta('property', 'og:title', ogTitle || title || 'Zentavix Private Limited');
    if (ogDescription || description) {
      upsertMeta('property', 'og:description', ogDescription || description);
    }
    upsertMeta('property', 'og:image', ogImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', twitterTitle || ogTitle || title || 'Zentavix Private Limited');
    if (twitterDescription || ogDescription || description) {
      upsertMeta('name', 'twitter:description', twitterDescription || ogDescription || description);
    }
    upsertMeta('name', 'twitter:image', twitterImage);
  }, [
    title,
    description,
    canonicalUrl,
    noindex,
    ogType,
    ogTitle,
    ogDescription,
    ogImage,
    twitterTitle,
    twitterDescription,
    twitterImage,
  ]);

  return null;
}
