// Works out who is visiting for the Analytics page, without storing anything personal:
// no cookies, no IP address is saved (only a daily-rotating hash, plus country/city looked up from the IP).
const crypto = require("node:crypto");

// Search engines, link-preview fetchers, uptime checks and known fake browsers are never counted.
const BOT_RE = /bot|crawl|spider|slurp|curl|wget|python|monitor|preview|headless|lighthouse|facebookexternalhit|uptime|go-http|java\/|iPhone OS 13_2_3|Chrome\/50\./i;
const TZ = process.env.ANALYTICS_TZ || "Asia/Kolkata";
const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" });

// The calendar day and hour in the author's time zone (India by default), so "today" matches their day.
function localParts(date = new Date()) {
  const p = Object.fromEntries(fmt.formatToParts(date).map((x) => [x.type, x.value]));
  return { day: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour) % 24 };
}

let geo; // undefined = not tried yet, null = not available
function geoModule() {
  if (geo !== undefined) return geo;
  geo = null;
  if (process.env.GEO_DISABLED === "true") return geo;
  if (process.env.NODE_ENV === "test" && process.env.GEO_IN_TEST !== "true") return geo;
  try { geo = require("geoip-lite"); } catch { geo = null; }
  return geo;
}
const geoAvailable = () => !!geoModule();

// Country code and city for an address, looked up on this server (nothing is sent to any other service).
function locate(ip) {
  const g = geoModule();
  if (!g || !ip) return {};
  try {
    const r = g.lookup(String(ip).replace(/^::ffff:/, ""));
    return r ? { country: r.country || null, city: r.city || null } : {};
  } catch { return {}; }
}

// Returns null when this request should not be counted, otherwise the anonymous details to record.
function describe(req) {
  const ua = String(req.get("user-agent") || "");
  if (!ua || BOT_RE.test(ua)) return null;
  if (process.env.NODE_ENV !== "test" && /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(String(req.get("host") || ""))) return null; // never count local development
  const { day, hour } = localParts();
  const visitor = crypto.createHash("sha256").update(`${day}|${req.ip}|${ua}`).digest("hex").slice(0, 16);
  const device = /mobile|android|iphone|ipad/i.test(ua) ? "mobile" : "desktop";
  let referrer = "";
  try { const u = new URL(req.get("referer") || ""); if (u.host !== req.get("host")) referrer = u.host.replace(/^www\./, ""); } catch { /* no referrer */ }
  return { day, hour, visitor, device, referrer, ...locate(req.ip) };
}

module.exports = { describe, localParts, locate, geoAvailable, BOT_RE };
