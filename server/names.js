// Plain-language names for the Analytics page (authors see "Book One", not "/book.html").
const PAGE_NAMES = {
  "/": "Home",
  "/about.html": "About the Author",
  "/ra-soul.html": "RA SOUL",
  "/vision.html": "The Consciousness Calling Vision",
  "/mission.html": "Our Mission",
  "/great-transition.html": "The Great Transition",
  "/master-light.html": "The Master Light",
  "/book.html": "Book One",
  "/explore.html": "Explore Consciousness Calling",
  "/inner-sun.html": "Inner Sun",
  "/light-code.html": "Light Codes",
  "/my-writing.html": "Future Writings",
  "/faqs.html": "FAQs",
  "/downloads.html": "Downloads",
  "/connect.html": "Connect",
  "/contact.html": "Connect",
};

function pageName(p) {
  if (PAGE_NAMES[p]) return PAGE_NAMES[p];
  const base = String(p || "").replace(/^\//, "").replace(/\.html$/, "").replace(/[-_]+/g, " ").trim();
  return base ? base.replace(/\b\w/g, (c) => c.toUpperCase()) : "Home";
}

let regionNames = null;
function countryName(code) {
  if (!code) return "";
  try {
    if (!regionNames) regionNames = new Intl.DisplayNames(["en"], { type: "region" });
    return regionNames.of(code) || code;
  } catch { return code; }
}

module.exports = { PAGE_NAMES, pageName, countryName };
