// scripts/check.js — data/sites.json에 등록된 모든 사이트의 실제 HTTP 상태 코드와 응답 시간을 측정해 status.json에 기록한다.
// GitHub Actions에서 30분마다 실행된다. 서버가 없어도 저장소 안에서 진짜 값(200/404/500)을 얻는 방법.
// 사용: node scripts/check.js   (의존성 없음, Node 20+ 전역 fetch)

const fs = require("node:fs/promises");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const SITES_FILE = path.join(ROOT, "data", "sites.json");
const OUT_FILE = path.join(ROOT, "status.json");
const TIMEOUT_MS = 12000;
const CONCURRENCY = 6;
const UA = "all-re-monitor/1.0 (+https://all-re.cloud)";

async function once(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const started = Date.now();
  try {
    // HEAD를 먼저, 405/501이면 GET으로 재시도
    let res = await fetch(url, { method: "HEAD", redirect: "follow", signal: controller.signal, headers: { "user-agent": UA } });
    if (res.status === 405 || res.status === 501 || res.status === 403) {
      res = await fetch(url, { method: "GET", redirect: "follow", signal: controller.signal, headers: { "user-agent": UA } });
      // 본문은 필요 없다 — 연결만 끊는다
      try { await res.body?.cancel(); } catch {}
    }
    const ms = Date.now() - started;
    return { code: res.status, ms, finalUrl: res.url || url };
  } catch (err) {
    const ms = Date.now() - started;
    const aborted = err?.name === "AbortError";
    return { code: null, ms, error: aborted ? "timeout" : (err?.cause?.code || err?.code || "network_error") };
  } finally {
    clearTimeout(timer);
  }
}

async function checkSite(site) {
  const result = await once(site.url);
  const ok = typeof result.code === "number" && result.code >= 200 && result.code < 400;
  return {
    name: site.name,
    url: site.url,
    featured: !!site.featured,
    code: result.code,
    ok,
    ms: result.ms,
    error: result.error || null,
    finalUrl: result.finalUrl || null,
  };
}

async function pool(items, size, worker) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (i < items.length) {
        const idx = i++;
        out[idx] = await worker(items[idx]);
      }
    })
  );
  return out;
}

(async () => {
  const sites = JSON.parse(await fs.readFile(SITES_FILE, "utf8"));
  const results = await pool(sites, CONCURRENCY, checkSite);
  const payload = {
    generatedAt: new Date().toISOString(),
    total: results.length,
    down: results.filter((r) => !r.ok).length,
    sites: results,
  };
  await fs.writeFile(OUT_FILE, JSON.stringify(payload, null, 2) + "\n", "utf8");
  console.log(`checked ${results.length} sites, down=${payload.down}`);
  for (const r of results.filter((x) => !x.ok)) {
    console.log(`  DOWN ${r.code ?? r.error} ${r.url}`);
  }
})();
