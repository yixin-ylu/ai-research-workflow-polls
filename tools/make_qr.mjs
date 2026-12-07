// Usage: node tools/make_qr.mjs https://<user>.github.io/<repo>/
// Writes qr.svg (used by the dashboard) and qr.png (for slides). Needs: npm i qrcode
import QRCode from "qrcode";
const url = process.argv[2];
if (!url) { console.error("Pass the poll URL"); process.exit(1); }
const opts = { errorCorrectionLevel: "M", margin: 2, color: { dark: "#1b2430", light: "#ffffff" } };
await QRCode.toFile("qr.svg", url, { ...opts, type: "svg" });
await QRCode.toFile("qr.png", url, { ...opts, width: 1200 });
console.log("Wrote qr.svg and qr.png for", url);
