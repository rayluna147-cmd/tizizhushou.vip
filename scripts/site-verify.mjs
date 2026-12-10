import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');

function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const htmlFiles = walkHtml(DIST);
const titles = new Map();
const descriptions = new Map();
const brokenLinks = [];
let jsonLdCount = 0;
let aggregateRatingHits = 0;
let missingCanonical = 0;
let missingH1 = 0;

for (const file of htmlFiles) {
  const rel = '/' + path.relative(DIST, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  const titleM = html.match(/<title>([^<]+)<\/title>/);
  const descM = html.match(/<meta name="description" content="([^"]*)"/);
  const canonM = html.match(/<link rel="canonical" href="([^"]+)"/);
  const h1Matches = html.match(/<h1[\s>]/g) || [];
  const ldMatches = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) || [];

  if (titleM) titles.set(titleM[1], (titles.get(titleM[1]) || 0) + 1);
  if (descM) descriptions.set(descM[1], (descriptions.get(descM[1]) || 0) + 1);
  if (!canonM) missingCanonical++;
  if (h1Matches.length === 0) missingH1++;

  for (const block of ldMatches) {
    const jsonStr = block.replace(/^<script[^>]*>|<\/script>$/g, '');
    JSON.parse(jsonStr);
    jsonLdCount++;
    if (jsonStr.includes('AggregateRating')) aggregateRatingHits++;
  }

  // Check internal hrefs
  const hrefRegex = /href="(\/[^"#?]*)"/g;
  let m;
  while ((m = hrefRegex.exec(html)) !== null) {
    const href = m[1];
    if (href === '/' || href.startsWith('/pagefind/') || href.startsWith('/_astro/') || href.includes('${')) continue;
    const targetFile = href.endsWith('/')
      ? path.join(DIST, href, 'index.html')
      : path.join(DIST, href);
    const targetDirIndex = path.join(DIST, href, 'index.html');
    if (!fs.existsSync(targetFile) && !fs.existsSync(targetDirIndex)) {
      brokenLinks.push({ from: rel, to: href });
    }
  }
}

const homeHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const expectedHomeTitle = '梯子推荐 2026：好用稳定的梯子对比，按预算和用途选 - 梯子助手';
const expectedHomeH1 = '梯子推荐 2026｜好用稳定的梯子怎么选？按预算、线路与设备对比';
const expectedBrands = [
  { name: '光年梯', code: 'GNT80', url: 'https://gnt001.gntvipaff.cc/#/?code=3Nq3FpHu' },
  { name: '极连云', code: 'JLY888', url: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW' },
  { name: '快狸', code: 'kl888', url: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY' },
  { name: '速界', code: 'sujie888', url: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w' },
  { name: '边缘节点', code: 'xk808', url: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL' },
  { name: '可信云', code: 'kxy80', url: 'https://everett7623.kosingaff.com//#/?code=4PQnpXx6' },
];

const dupTitles = [...titles.entries()].filter(([, c]) => c > 1);
const dupDescs = [...descriptions.entries()].filter(([, c]) => c > 1);

const requiredAssets = [
  'sitemap-index.xml',
  'sitemap-0.xml',
  'robots.txt',
  'rss.xml',
  'pagefind/pagefind.js',
  'pagefind/pagefind-ui.js',
  '_headers',
  'BingSiteAuth.xml',
  'tizizhushou2026indexnowkey8842.txt',
];
const missingAssets = requiredAssets.filter((f) => !fs.existsSync(path.join(DIST, f)));

console.log(
  JSON.stringify(
    {
      totalHtmlPages: htmlFiles.length,
      homeTitleMatch: homeHtml.includes(`<title>${expectedHomeTitle}</title>`),
      homeH1Match: homeHtml.includes(expectedHomeH1),
      brandChecks: expectedBrands.map((b) => ({
        name: b.name,
        hasName: homeHtml.includes(b.name),
        hasCode: homeHtml.includes(b.code),
        hasExactUrl: homeHtml.includes(b.url),
      })),
      duplicateTitles: dupTitles,
      duplicateDescriptions: dupDescs,
      missingCanonical,
      missingH1,
      validJsonLdBlocks: jsonLdCount,
      aggregateRatingHits,
      brokenInternalLinksCount: brokenLinks.length,
      brokenInternalUniqueTargets: [...new Set(brokenLinks.map((b) => b.to))].sort(),
      missingAssets,
    },
    null,
    2
  )
);
