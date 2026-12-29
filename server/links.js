// Short links used by the website's buttons. Each click is counted (one anonymous tally, no cookies) and then
// the reader is sent on. Only addresses listed here, or files already saved in the admin, can ever be opened.
const crypto = require("node:crypto");

// key -> where it goes, and how it is described on the Analytics page. Change a store address here.
const TARGETS = {
  sample: { to: "/downloads.html#sample-book-downloads", label: "Sample Book Download", group: "sample" },
  "paperback-storymirror": { to: "https://shop.storymirror.com/Consciousness-Calling/p/1xh60cjzta3mx4p0uvr", label: "StoryMirror Shop", group: "paperback" },
  "paperback-amazon": { to: "https://amzn.in/d/06IrAGQ6", label: "Amazon.in", group: "paperback" },
  "paperback-flipkart": { to: "https://dl.flipkart.com/s/NT6AOAuuuN", label: "Flipkart", group: "paperback" },
  "ebook-storymirror": { to: "https://shop.storymirror.com/Consciousness-Calling/p/1xh60cj18jc3mxfp3xkw", label: "StoryMirror Shop", group: "ebook" },
  "ebook-amazon": { to: "https://www.amazon.in/dp/B0HVPK6XFB/ref=tmm_kin_swatch_0?_encoding=UTF8&th=1", label: "Amazon.in", group: "ebook" },
  "ebook-googlebooks": { to: "https://play.google.com/store/books/details?id=tSE7EgAAQBAJ", label: "Google Play Books", group: "ebook" },
};

// Short, stable id for a saved download address (used in /dl/<id>).
const downloadId = (url) => crypto.createHash("sha1").update(String(url)).digest("hex").slice(0, 10);
const isWebAddress = (u) => typeof u === "string" && /^(https?:\/\/|\/(?!\/))/.test(u);

module.exports = { TARGETS, downloadId, isWebAddress };
