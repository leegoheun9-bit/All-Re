// scripts/certs.js — 각 도메인의 SSL 인증서 만료일과 등록(도메인) 만료일을 읽어 certs.json에 기록한다.
// 하루 1회 실행. SSL은 TLS 핸드셰이크에서, 도메인 만료일은 RDAP(공개 registry API)에서 읽는다.
// 사용: node scripts/certs.js

const fs = require("node:fs/promises");
const path = require("node:path");
const tls = require("node:tls");

const ROOT = path.join(__dirname, "..");
const SITES_FILE = path.join(ROOT, "data", "sites.json");
const OUT_FILE = path.join(ROOT, "certs.json");

function hostOf(url) {
  try {
    const u = new URL(url);
    return u.hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

function sslExpiry(host) {
  return new Promise((resolve) => {
    const socket = tls.connect(
      { host, port: 443, servername: host, timeout: 10000, rejectUnauthorized: false },
      () => {
        const cert = socket.getPeerCertificate();
        socket.end();
        if (!cert || !cert.valid_to) return resolve({ sslExpiresAt: null, sslIssuer: null });
        resolve({
          sslExpiresAt: new Date(cert.valid_to).toISOString(),
          sslIssuer: cert.issuer?.O || cert.issuer?.CN || null,
        });
      }
    );
    socket.on("timeout", () => { socket.destroy(); resolve({ sslExpiresAt: null, sslIssuer: null }); });
    socket.on("error", () => resolve({ sslExpiresAt: null, sslIssuer: null }));
  });
}

async function domainExpiry(host) {
  // RDAP bootstrap(rdap.org)가 TLD별 registry로 넘겨 준다. 실패해도 치명적이지 않다.
  try {
    const res = await fetch(`https://rdap.org/domain/${host}`, {
      headers: { accept: "application/rdap+json", "user-agent": "all-re-monitor/1.0" },
      redirect: "follow",
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) return { domainExpiresAt: null, domainRegistrar: null };
    const data = await res.json();
    const ev = (data.events || []).find((e) => /expir/i.test(e.eventAction || ""));
    const registrar = (data.entities || [])
      .find((e) => (e.roles || []).includes("registrar"))?.vcardArray?.[1]?.find((v) => v[0] === "fn")?.[3] || null;
    return {
      domainExpiresAt: ev?.eventDate ? new Date(ev.eventDate).toISOString() : null,
      domainRegistrar: registrar,
    };
  } catch {
    return { domainExpiresAt: null, domainRegistrar: null };
  }
}

function daysUntil(iso) {
  if (!iso) return null;
  const ms = new Date(iso).getTime() - Date.now();
  return Math.floor(ms / 86400000);
}

(async () => {
  const sites = JSON.parse(await fs.readFile(SITES_FILE, "utf8"));
  const hosts = [...new Set(sites.map((s) => hostOf(s.url)).filter(Boolean))];
  const out = [];
  for (const host of hosts) {
    const [ssl, dom] = await Promise.all([sslExpiry(host), domainExpiry(host)]);
    out.push({
      host,
      ...ssl,
      ...dom,
      sslDaysLeft: daysUntil(ssl.sslExpiresAt),
      domainDaysLeft: daysUntil(dom.domainExpiresAt),
    });
  }
  await fs.writeFile(
    OUT_FILE,
    JSON.stringify({ generatedAt: new Date().toISOString(), hosts: out }, null, 2) + "\n",
    "utf8"
  );
  for (const h of out) console.log(`${h.host} ssl=${h.sslDaysLeft}d domain=${h.domainDaysLeft}d`);
})();
