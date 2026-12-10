import fs from 'node:fs';
import path from 'node:path';

const HOST = 'tizizhushou.vip';
const SITE_ORIGIN = `https://${HOST}`;
const KEY = process.env.INDEXNOW_KEY || 'tizizhushou2026indexnowkey8842';
const KEY_LOCATION = `${SITE_ORIGIN}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const SITEMAP_PATH = path.resolve('dist/sitemap-0.xml');

const args = new Set(process.argv.slice(2));
const dryRun = args.has('--dry-run');
const skipKeyCheck = args.has('--skip-key-check');

function extractUrlsFromSitemap(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`找不到 ${filePath}，请先运行 npm run build 生成 Sitemap。`);
  }
  const xml = fs.readFileSync(filePath, 'utf8');
  const urls = [];
  const regex = /<loc>([^<]+)<\/loc>/g;
  let m;
  while ((m = regex.exec(xml)) !== null) {
    const u = m[1].trim();
    if (u.startsWith(SITE_ORIGIN) && !u.includes('/404')) {
      urls.push(u);
    }
  }
  return [...new Set(urls)];
}

async function verifyKeyLive() {
  try {
    const res = await fetch(KEY_LOCATION, {
      method: 'GET',
      signal: AbortSignal.timeout(12000),
      headers: { 'User-Agent': 'TiziZhushou-IndexNow-Client/2.0' },
    });
    if (!res.ok) {
      return { ok: false, status: res.status, reason: `HTTP ${res.status}` };
    }
    const body = (await res.text()).trim();
    if (body !== KEY) {
      return { ok: false, status: res.status, reason: `密钥文件内容不匹配（返回前 60 字符：${body.slice(0, 60)}）` };
    }
    return { ok: true, status: res.status };
  } catch (err) {
    return { ok: false, status: 0, reason: err?.message || String(err) };
  }
}

async function main() {
  const urlList = extractUrlsFromSitemap(SITEMAP_PATH);
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`IndexNow Host: ${HOST}`);
  console.log(`Key Location:  ${KEY_LOCATION}`);
  console.log(`URL Count:     ${urlList.length}`);

  if (dryRun) {
    console.log('\n[DRY RUN] 未实际发送请求。前 5 条与最后 2 条 URL 预览：');
    console.log(urlList.slice(0, 5).join('\n'));
    console.log('...');
    console.log(urlList.slice(-2).join('\n'));
    return;
  }

  if (!skipKeyCheck) {
    console.log('\n正在校验线上密钥文件是否已可访问...');
    const check = await verifyKeyLive();
    if (!check.ok) {
      console.error(`线上密钥校验未通过：${check.reason}`);
      console.error('请确认 Cloudflare Pages 已部署最新代码且域名 tizizhushou.vip 已解析生效，再重新执行 npm run indexnow:submit。');
      process.exitCode = 1;
      return;
    }
    console.log(`线上密钥校验通过（HTTP ${check.status}）。`);
  }

  console.log(`\n正在向 ${ENDPOINT} 提交 ${urlList.length} 条 URL...`);
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    signal: AbortSignal.timeout(15000),
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  if (res.status === 200 || res.status === 202) {
    console.log(`IndexNow 提交成功！HTTP ${res.status}（Bing 等支持 IndexNow 的搜索引擎将同步接收通知）。`);
  } else {
    console.error(`IndexNow 提交返回异常：HTTP ${res.status} - ${text}`);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('IndexNow 执行失败：', err?.message || err);
  process.exitCode = 1;
});
