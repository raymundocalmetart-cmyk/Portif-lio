// Catálogo de joyas: lee data/pecas.json y dibuja la lista y la ficha de cada pieza.
const T = {
  es: {search: "Buscar por código o nombre", all: "Todos", type: "Tipo", material: "Material", stones: "Piedras", code: "Código", back: "← Volver", ask: "Consultar por WhatsApp", hello: "Hola, me interesa la pieza", empty: "No hay piezas con esos filtros.", sold: "Vendida", video: "Video", price: "Precio", none: "Sin piedras"},
  pt: {search: "Buscar por código ou nome", all: "Todos", type: "Tipo", material: "Material", stones: "Pedras", code: "Código", back: "← Voltar", ask: "Consultar pelo WhatsApp", hello: "Olá, tenho interesse na peça", empty: "Nenhuma peça com esses filtros.", sold: "Vendida", video: "Vídeo", price: "Preço", none: "Sem pedras"},
  en: {search: "Search by code or name", all: "All", type: "Type", material: "Material", stones: "Stones", code: "Code", back: "← Back", ask: "Ask on WhatsApp", hello: "Hi, I'm interested in piece", empty: "No pieces match these filters.", sold: "Sold", video: "Video", price: "Price", none: "No stones"}
};

let DATA = null;
let lang = "es";
try {
  const saved = localStorage.getItem("lang");
  const nav = (navigator.language || "es").slice(0, 2);
  lang = saved || (["es", "pt", "en"].includes(nav) ? nav : "es");
} catch (e) {}

const filters = {q: "", tipo: "", material: ""};
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const tr = o => (o && (o[lang] || o.es)) || "";
const t = k => T[lang][k];
const label = (group, key) => tr((DATA.siglas[group] || {})[key]) || key;
// Una foto puede ser un archivo del propio sitio (ej. fotos/AN-AG-ESM-001.jpg) o el ID de un archivo de Google Drive.
const isLocal = v => /\.(jpe?g|png|webp|gif|svg)$/i.test(v) || v.includes("/");
const photo = id => !id ? "" : (isLocal(id) ? id : "https://drive.google.com/thumbnail?id=" + encodeURIComponent(id) + "&sz=w1000");
const mats = p => p.materiales || (p.material ? [p.material] : []);
const priceText = p => (p.precio && p.precio.valor > 0) ? p.precio.valor + " " + (p.precio.moneda || "") : "";

function render() {
  document.documentElement.lang = lang;
  $("#langs").innerHTML = ["es", "pt", "en"].map(l => '<button data-l="' + l + '" class="' + (l === lang ? "on" : "") + '">' + l.toUpperCase() + "</button>").join("");
  const m = location.hash.match(/^#\/pieza\/(.+)$/);
  if (m) renderDetail(decodeURIComponent(m[1]));
  else renderList();
}

function options(group) {
  return '<option value="">' + esc(t("all")) + "</option>" +
    Object.keys(DATA.siglas[group]).filter(k => k !== "MX").map(k => '<option value="' + esc(k) + '">' + esc(label(group, k)) + "</option>").join("");
}

function renderList() {
  $("#app").innerHTML =
    '<div class="filters">' +
    '<input id="q" type="search" placeholder="' + esc(t("search")) + '" value="' + esc(filters.q) + '">' +
    '<select id="ftipo" aria-label="' + esc(t("type")) + '">' + options("tipos") + "</select>" +
    '<select id="fmat" aria-label="' + esc(t("material")) + '">' + options("materiales") + "</select>" +
    "</div><div id=\"grid\" class=\"grid\"></div>";
  $("#ftipo").value = filters.tipo;
  $("#fmat").value = filters.material;
  $("#q").oninput = e => { filters.q = e.target.value; updateGrid(); };
  $("#ftipo").onchange = e => { filters.tipo = e.target.value; updateGrid(); };
  $("#fmat").onchange = e => { filters.material = e.target.value; updateGrid(); };
  updateGrid();
}

function updateGrid() {
  const q = filters.q.trim().toLowerCase();
  const list = DATA.piezas.filter(p =>
    (!filters.tipo || p.tipo === filters.tipo) &&
    (!filters.material || mats(p).includes(filters.material)) &&
    (!q || p.codigo.toLowerCase().includes(q) || tr(p.nombre).toLowerCase().includes(q)));
  $("#grid").innerHTML = list.length ? list.map(p => {
    const img = photo((p.fotos || [])[0]);
    return '<a class="card" href="#/pieza/' + encodeURIComponent(p.codigo) + '">' +
      '<div class="ph"' + (img ? ' style="background-image:url(\'' + esc(img) + '\')"' : "") + ">" + (img ? "" : "📷") + "</div>" +
      '<div class="info"><div class="code">' + esc(p.codigo) + (p.disponible === false ? '<span class="sold">' + esc(t("sold")) + "</span>" : "") + "</div>" +
      '<div class="name">' + esc(tr(p.nombre)) + "</div>" +
      '<div class="price">' + esc(priceText(p)) + "</div></div></a>";
  }).join("") : '<p class="msg">' + esc(t("empty")) + "</p>";
}

function renderDetail(code) {
  const p = DATA.piezas.find(x => x.codigo === code);
  if (!p) { location.hash = "#/"; return; }
  const stones = (p.piedras || []).map(k => label("piedras", k)).join(", ") || t("none");
  const fotos = (p.fotos || []).map(id => '<img loading="lazy" src="' + esc(photo(id)) + '" alt="' + esc(tr(p.nombre)) + '">').join("");
  const video = p.video ? '<div class="video"><iframe src="https://drive.google.com/file/d/' + encodeURIComponent(p.video) + '/preview" allow="autoplay" allowfullscreen title="' + esc(t("video")) + '"></iframe></div>' : "";
  const wa = String(DATA.whatsapp || "").replace(/\D/g, "");
  const msg = t("hello") + " " + p.codigo + " - " + tr(p.nombre);
  const btn = wa ? '<a class="btn" href="https://wa.me/' + wa + "?text=" + encodeURIComponent(msg) + '" target="_blank" rel="noopener">' + esc(t("ask")) + "</a>" : "";
  const price = priceText(p);
  $("#app").innerHTML =
    '<div class="detail"><a class="back" href="#/">' + esc(t("back")) + "</a>" +
    "<h1>" + esc(tr(p.nombre)) + (p.disponible === false ? '<span class="sold">' + esc(t("sold")) + "</span>" : "") + "</h1>" +
    '<div class="gallery">' + fotos + "</div>" + video +
    "<p>" + esc(tr(p.descripcion)) + "</p>" +
    (price ? '<div class="big-price">' + esc(price) + "</div>" : "") +
    '<table class="specs">' +
    "<tr><td>" + esc(t("code")) + "</td><td>" + esc(p.codigo) + "</td></tr>" +
    "<tr><td>" + esc(t("type")) + "</td><td>" + esc(label("tipos", p.tipo)) + "</td></tr>" +
    "<tr><td>" + esc(t("material")) + "</td><td>" + esc(mats(p).map(k => label("materiales", k)).join(", ")) + "</td></tr>" +
    "<tr><td>" + esc(t("stones")) + "</td><td>" + esc(stones) + "</td></tr></table>" +
    btn + "</div>";
  window.scrollTo(0, 0);
}

document.addEventListener("click", e => {
  const b = e.target.closest("#langs button");
  if (!b) return;
  lang = b.dataset.l;
  try { localStorage.setItem("lang", lang); } catch (err) {}
  render();
});
window.addEventListener("hashchange", () => { if (DATA) render(); });

fetch("data/pecas.json")
  .then(r => r.json())
  .then(d => { DATA = d; render(); })
  .catch(() => { $("#app").innerHTML = '<p class="msg">No se pudo cargar el catálogo.</p>'; });
