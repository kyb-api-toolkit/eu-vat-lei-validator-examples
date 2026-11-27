const HOST = "eu-vat-and-lei-validator.p.rapidapi.com";
const KEY = process.env.RAPIDAPI_KEY;
if (!KEY) {
  console.error("Set RAPIDAPI_KEY first (see README).");
  process.exit(1);
}

const headers = { "x-rapidapi-host": HOST, "x-rapidapi-key": KEY, "content-type": "application/json" };
const BASE = `https://${HOST}`;

async function get(path, params = {}) {
  const res = await fetch(`${BASE}${path}?${new URLSearchParams(params)}`, { headers });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function post(path, body) {
  const res = await fetch(BASE + path, { method: "POST", headers, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

console.log(JSON.stringify(await get("/vat/validate", { number: "FR40303265045" }), null, 2).slice(0, 1200));
console.log(JSON.stringify(await get("/lei/validate", { lei: "HWUPKR0MPOU8FGXBT394" }), null, 2).slice(0, 1200));
console.log(JSON.stringify(await get("/lei/search", { q: "siemens", limit: "3", country: "DE" }), null, 2).slice(0, 1200));
console.log(JSON.stringify(await post("/vat/batch", { numbers: ["FR40303265045", "IT00743110157"] }), null, 2).slice(0, 1200));
