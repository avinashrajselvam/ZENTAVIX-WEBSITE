import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const PRODUCTION_HOST = 'www.zentavixpvtltd.com';
const PRODUCTION_ORIGIN = `https://${PRODUCTION_HOST}`;
const KEY_FILENAME = '7d6f4b19d62d4555aa1af9d3e38343d7.txt';
const EXPECTED_KEY = '7d6f4b19d62d4555aa1af9d3e38343d7';
const KEY_LOCATION = `${PRODUCTION_ORIGIN}/${KEY_FILENAME}`;

const rootDir = process.cwd();
const publicKeyPath = path.join(rootDir, 'public', KEY_FILENAME);
const sitemapPath = path.join(rootDir, 'public', 'sitemap.xml');

function readLocalKey() {
  if (!fs.existsSync(publicKeyPath)) {
    throw new Error(`IndexNow key file not found at ${publicKeyPath}`);
  }
  const key = fs.readFileSync(publicKeyPath, 'utf-8').trim();
  if (key !== EXPECTED_KEY) {
    throw new Error(`IndexNow key mismatch in ${KEY_FILENAME}`);
  }
  return key;
}

function readSitemapUrls() {
  if (!fs.existsSync(sitemapPath)) {
    throw new Error(`sitemap.xml not found at ${sitemapPath}`);
  }
  const xml = fs.readFileSync(sitemapPath, 'utf-8');
  const matches = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)];
  return matches.map((m) => m[1]);
}

const FILE_TO_ROUTE = {
  'src/pages/Home.jsx': '/',
  'src/pages/About.jsx': '/about',
  'src/pages/Services.jsx': '/services',
  'src/pages/Industries.jsx': '/industries',
  'src/pages/Contact.jsx': '/contact',
  'src/pages/PrivacyPolicy.jsx': '/privacy',
  'src/pages/Terms.jsx': '/terms',
  'src/pages/Cookies.jsx': '/cookies',
};

const GLOBAL_PUBLIC_FILES = new Set([
  'index.html',
  'src/App.jsx',
  'src/components/Header.jsx',
  'src/components/Footer.jsx',
  'src/seo/routesMeta.js',
]);

function readChangedUrlsFromGit(range = 'HEAD~1..HEAD') {
  let changedFiles = [];

  try {
    const output = execFileSync('git', ['diff', '--name-only', range], {
      cwd: rootDir,
      encoding: 'utf-8',
    });
    changedFiles = output
      .split(/\r?\n/)
      .map((f) => f.trim().replace(/\\/g, '/'))
      .filter(Boolean);
  } catch (rangeError) {
    console.warn(`Could not resolve change range "${range}": ${rangeError.message.split('\n')[0]}`);

    try {
      const headDetails = execFileSync('git', ['rev-list', '--parents', '-n', '1', 'HEAD'], {
        cwd: rootDir,
        encoding: 'utf-8',
      }).trim().split(/\s+/);

      if (headDetails.length > 1) {
        const parentSha = headDetails[1];
        const output = execFileSync(
          'git',
          ['diff', '--name-only', `${parentSha}..HEAD`],
          { cwd: rootDir, encoding: 'utf-8' }
        );
        changedFiles = output
          .split(/\r?\n/)
          .map((f) => f.trim().replace(/\\/g, '/'))
          .filter(Boolean);
      } else {
        const isShallow = execFileSync('git', ['rev-parse', '--is-shallow-repository'], {
          cwd: rootDir,
          encoding: 'utf-8',
        }).trim() === 'true';

        if (!isShallow) {
          const output = execFileSync(
            'git',
            ['diff-tree', '--root', '--no-commit-id', '--name-only', '-r', 'HEAD'],
            { cwd: rootDir, encoding: 'utf-8' }
          );
          changedFiles = output
            .split(/\r?\n/)
            .map((f) => f.trim().replace(/\\/g, '/'))
            .filter(Boolean);
        } else {
          console.warn('Cannot determine changed files because the Git checkout is shallow.');
        }
      }
    } catch (fallbackError) {
      console.warn(`Could not determine changed files from Git history: ${fallbackError.message.split('\n')[0]}`);
    }
  }

  if (changedFiles.includes(`public/${KEY_FILENAME}`)) {
    return readSitemapUrls();
  }

  const urls = new Set();
  for (const file of changedFiles) {
    if (FILE_TO_ROUTE[file]) {
      urls.add(`${PRODUCTION_ORIGIN}${FILE_TO_ROUTE[file]}`);
    } else if (GLOBAL_PUBLIC_FILES.has(file)) {
      for (const u of readSitemapUrls()) {
        urls.add(u);
      }
    }
  }

  return [...urls];
}

function sanitizeAndDedupeUrls(rawUrls) {
  const valid = new Set();

  for (const raw of rawUrls) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) continue;

    let normalizedInput = trimmed;
    if (trimmed.startsWith('/')) {
      normalizedInput = `${PRODUCTION_ORIGIN}${trimmed}`;
    }

    let parsed;
    try {
      parsed = new URL(normalizedInput);
    } catch {
      console.warn(`Skipping invalid URL: ${trimmed}`);
      continue;
    }

    const host = parsed.hostname.toLowerCase();
    if (
      parsed.protocol !== 'https:' ||
      host !== PRODUCTION_HOST ||
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.endsWith('.vercel.app')
    ) {
      console.warn(`Skipping non-production URL: ${parsed.href}`);
      continue;
    }

    if (parsed.pathname === '/admin' || parsed.pathname.startsWith('/admin/')) {
      console.warn(`Skipping private admin URL: ${parsed.href}`);
      continue;
    }

    parsed.search = '';
    parsed.hash = '';
    valid.add(parsed.toString());
  }

  return [...valid];
}

function parseArgs(argv) {
  const options = {
    dryRun: false,
    skipKeyCheck: false,
    changed: false,
    range: 'HEAD~1..HEAD',
    urls: [],
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--dry-run') {
      options.dryRun = true;
    } else if (arg === '--skip-key-check') {
      options.skipKeyCheck = true;
    } else if (arg === '--changed') {
      options.changed = true;
    } else if (arg === '--range' && argv[i + 1]) {
      options.changed = true;
      options.range = argv[i + 1];
      i += 1;
    } else if (arg === '--urls' && argv[i + 1]) {
      options.urls.push(...argv[i + 1].split(','));
      i += 1;
    } else if (!arg.startsWith('--')) {
      options.urls.push(arg);
    }
  }

  return options;
}

async function verifyRemoteKeyFile(expectedKey) {
  const res = await fetch(KEY_LOCATION, {
    method: 'GET',
    headers: { Accept: 'text/plain' },
  });

  if (!res.ok) {
    throw new Error(
      `Verification file not publicly accessible (${res.status} ${res.statusText}) at ${KEY_LOCATION}`
    );
  }

  const body = (await res.text()).trim();
  if (body !== expectedKey) {
    throw new Error(`Remote verification file content does not match expected IndexNow key at ${KEY_LOCATION}`);
  }
}

async function submitToIndexNow(key, urlList) {
  const payload = {
    host: PRODUCTION_HOST,
    key,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify(payload),
  });

  const responseText = await response.text();

  if (response.status === 200 || response.status === 202) {
    console.log(
      `IndexNow submission accepted (HTTP ${response.status}) for ${urlList.length} URL(s).`
    );
    return;
  }

  if (response.status === 400) {
    throw new Error(`IndexNow HTTP 400 Bad Request: ${responseText || 'Invalid payload format'}`);
  }
  if (response.status === 403) {
    throw new Error(`IndexNow HTTP 403 Forbidden: Key not valid or not matching keyLocation.`);
  }
  if (response.status === 422) {
    throw new Error(
      `IndexNow HTTP 422 Unprocessable Entity: URLs do not belong to host ${PRODUCTION_HOST} or key mismatch.`
    );
  }
  if (response.status === 429) {
    const retryAfter = response.headers.get('retry-after');
    throw new Error(
      `IndexNow HTTP 429 Too Many Requests (rate limited).${retryAfter ? ` Retry-After: ${retryAfter}s` : ''}`
    );
  }

  throw new Error(`IndexNow unexpected HTTP ${response.status}: ${responseText}`);
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const key = readLocalKey();
  const rawUrls =
    options.urls.length > 0
      ? options.urls
      : options.changed
        ? readChangedUrlsFromGit(options.range)
        : readSitemapUrls();
  const urlList = sanitizeAndDedupeUrls(rawUrls);

  if (urlList.length === 0) {
    console.log('No valid production URLs to submit to IndexNow.');
    return;
  }

  if (options.dryRun) {
    console.log('IndexNow dry-run payload:');
    console.log(
      JSON.stringify(
        {
          endpoint: INDEXNOW_ENDPOINT,
          host: PRODUCTION_HOST,
          keyLocation: KEY_LOCATION,
          urlList,
        },
        null,
        2
      )
    );
    return;
  }

  if (!options.skipKeyCheck) {
    await verifyRemoteKeyFile(key);
  }

  await submitToIndexNow(key, urlList);
}

main().catch((err) => {
  console.error('IndexNow error:', err.message);
  process.exit(1);
});
