import fs from 'node:fs';
import path from 'node:path';

const ARTICLES_DIR = path.resolve('src/content/articles');
const OUT_JSON = path.resolve('content-audit.json');
const OUT_CSV = path.resolve('content-audit.csv');

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else if (entry.name.endsWith('.md')) {
      results.push(full);
    }
  }
  return results;
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const fm = match[1];
  const body = match[2];

  const getStr = (key) => {
    const m = fm.match(new RegExp(`^${key}:\\s*["']?([^"'\\r\\n]+)["']?\\s*$`, 'm'));
    return m ? m[1].trim() : '';
  };
  const getNum = (key) => {
    const v = getStr(key);
    return v ? Number(v) : 0;
  };
  const getArray = (key) => {
    const inline = fm.match(new RegExp(`^${key}:\\s*\\[(.*?)\\]\\s*$`, 'm'));
    if (inline) {
      return inline[1]
        .split(',')
        .map((s) => s.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    }
    const block = fm.match(new RegExp(`^${key}:\\s*\\r?\\n((?:\\s+-\\s+.*\\r?\\n?)+)`, 'm'));
    if (!block) return [];
    return block[1]
      .split(/\r?\n/)
      .map((line) => line.replace(/^\s*-\s*/, '').trim().replace(/^["']|["']$/g, ''))
      .filter(Boolean);
  };

  return {
    meta: {
      title: getStr('title'),
      seoTitle: getStr('seoTitle'),
      description: getStr('description'),
      url: getStr('url'),
      category: getStr('category'),
      categoryLabel: getStr('categoryLabel'),
      primaryKeyword: getStr('primaryKeyword'),
      secondaryKeywords: getArray('secondaryKeywords'),
      targetWordCount: getNum('targetWordCount') || 10000,
      updatedAt: getStr('updatedAt'),
    },
    body,
  };
}

function countChineseBodyChars(body) {
  // 剔除代码块、行内代码、URL 与 HTML 标签
  const cleaned = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/https?:\/\/[^\s)]+/g, ' ')
    .replace(/<[^>]+>/g, ' ');
  const matches = cleaned.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

function countInternalLinks(body) {
  const matches = body.match(/\]\(\/[a-z0-9\-\/]+\)/gi);
  return matches ? matches.length : 0;
}

const files = walk(ARTICLES_DIR).sort();
const rows = files.map((file) => {
  const raw = fs.readFileSync(file, 'utf8');
  const { meta, body } = parseFrontmatter(raw);
  const actualChineseChars = countChineseBodyChars(body);
  const internalLinkCount = countInternalLinks(body);
  const minTarget = meta.targetWordCount <= 5500 ? 4500 : 9000;
  const maxTarget = meta.targetWordCount <= 5500 ? 5800 : 12000;
  const wordCountPass = actualChineseChars >= minTarget;

  return {
    file: path.relative(process.cwd(), file).replace(/\\/g, '/'),
    url: meta.url,
    title: meta.title,
    primaryKeyword: meta.primaryKeyword,
    secondaryKeywords: meta.secondaryKeywords,
    articleType: meta.category,
    targetWordCount: meta.targetWordCount,
    actualChineseChars,
    wordCountStatus: wordCountPass ? (actualChineseChars <= maxTarget ? 'pass' : 'pass-long') : 'under-target',
    creationStatus: 'completed',
    seoStatus: meta.seoTitle && meta.description && meta.url ? 'complete' : 'incomplete',
    internalLinkCount,
    internalLinkStatus: internalLinkCount >= 3 ? 'good' : 'needs-more',
    updatedAt: meta.updatedAt || '2026-12-10',
  };
});

const summary = {
  generatedAt: new Date().toISOString(),
  totalArticles: rows.length,
  totalChineseChars: rows.reduce((s, r) => s + r.actualChineseChars, 0),
  passedCount: rows.filter((r) => r.wordCountStatus.startsWith('pass')).length,
  underTargetCount: rows.filter((r) => r.wordCountStatus === 'under-target').length,
  rows,
};

fs.writeFileSync(OUT_JSON, JSON.stringify(summary, null, 2), 'utf8');

const csvHeader = [
  'URL',
  '文章标题',
  '主关键词',
  '次级关键词',
  '文章类型',
  '目标字数',
  '实际中文字符数',
  '字数状态',
  '创建状态',
  'SEO状态',
  '内链数量',
  '内链状态',
  '最后更新时间',
].join(',');

const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const csvLines = [
  csvHeader,
  ...rows.map((r) =>
    [
      r.url,
      r.title,
      r.primaryKeyword,
      r.secondaryKeywords.join(' / '),
      r.articleType,
      r.targetWordCount,
      r.actualChineseChars,
      r.wordCountStatus,
      r.creationStatus,
      r.seoStatus,
      r.internalLinkCount,
      r.internalLinkStatus,
      r.updatedAt,
    ]
      .map(esc)
      .join(',')
  ),
];

fs.writeFileSync(OUT_CSV, '\uFEFF' + csvLines.join('\n'), 'utf8');

console.log(`Audited ${rows.length} articles | Total Chinese chars: ${summary.totalChineseChars} | Passed: ${summary.passedCount} | Under-target: ${summary.underTargetCount}`);
for (const r of rows) {
  if (r.wordCountStatus === 'under-target') {
    console.log(`  [UNDER] ${r.url} (${r.actualChineseChars} / target ${r.targetWordCount})`);
  }
}
