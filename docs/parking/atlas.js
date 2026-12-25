"use strict";

const $ = id => document.getElementById(id);
const words = {
  ko: {
    title: "불법주정차 신고 분포", capital: "수도권", country: "전국", layers: "지도 설정",
    roads: "도로", sat: "위성", reports: "신고 격자", province: "시도 경계", county: "시군구 경계", names: "시군구 이름",
    picked: "선택한 격자 · 연간 신고 건수", scale: "1 km 격자당 연간 신고 건수", common: "3개 연도 공통 범례",
    tip: "격자를 누르면 세 해의 신고 구간을 비교할 수 있습니다.", missing: "미표시 격자는 0건으로 간주하지 않습니다.",
    absent: "미표시", years: "연도 선택", close: "선택 해제", play: "4초마다 연도 전환", pause: "일시 정지",
    zoomIn: "확대", zoomOut: "축소", lang: "View in English"
  },
  en: {
    title: "Illegal parking & stopping", capital: "Seoul area", country: "Korea", layers: "Layers",
    roads: "Streets", sat: "Satellite", reports: "Report grid", province: "Provinces", county: "Districts", names: "District names",
    picked: "Annual reports in this cell", scale: "Annual reports per 1 km cell", common: "Same scale for all years",
    tip: "Select a cell to compare all three years.", missing: "An unmapped cell does not imply zero reports.",
    absent: "Not mapped", years: "Select year", close: "Clear selection", play: "Play years every 4 seconds", pause: "Pause",
    zoomIn: "Zoom in", zoomOut: "Zoom out", lang: "한국어로 보기"
  }
};
const years = [2021, 2022, 2023];
const ranges = ["1–4", "5–19", "20–49", "50–99", "100–299", "300–499", "500–999", "1,000+"];
const palette = ["#ffede1", "#fdceba", "#fca683", "#fc805f", "#f95539", "#e62b23", "#bf101b", "#83000e"];
const params = new URLSearchParams(location.search);
let lang = params.get("lang") === "en" ? "en" : "ko";
let year = years.includes(Number(params.get("year"))) ? Number(params.get("year")) : 2023;
let selection = null;
let timer = null;

function saveView() {
  const url = new URL(location.href);
  url.searchParams.set("year", year);
  if (lang === "en") url.searchParams.set("lang", lang);
  else url.searchParams.delete("lang");
  history.replaceState(null, "", url);
}

function drawLegend() {
  ranges.forEach((label, i) => {
    const item = document.createElement("li");
    item.style.setProperty("--paint", palette[i]);
    item.textContent = label;
    $("colors").append(item);
  });
}

// Each 22-byte record stores four geographic corners in microdegrees, followed by
// one 4-bit class per year, oldest first. Class zero means absent from that map.
function createCells() {
  const raw = Uint8Array.from(atob(gridBytes), c => c.charCodeAt(0));
  const view = new DataView(raw.buffer);
  const canvas = L.canvas({padding: 0.2});
  const cells = [];
  for (let off = 0; off < view.byteLength; off += 22) {
    const x = view.getInt32(off, true), y = view.getInt32(off + 4, true);
    const points = [[y / 1e6, x / 1e6]];
    for (let i = 0; i < 3; i++) {
      const dx = view.getInt16(off + 8 + i * 4, true);
      const dy = view.getInt16(off + 10 + i * 4, true);
      points.push([(y + dy) / 1e6, (x + dx) / 1e6]);
    }
    const code = view.getUint16(off + 20, true);
    const cell = L.polygon(points, {
      renderer: canvas, stroke: false, smoothFactor: 0, bubblingMouseEvents: false
    });
    cell.bins = [code & 15, (code >> 4) & 15, (code >> 8) & 15];
    cell.setStyle(paint(cell.bins[year - 2021]));
    cells.push(cell);
  }
  return cells;
}

function paint(bin) {
  return {fillColor: palette[bin - 1] || "transparent", fillOpacity: bin ? 0.82 : 0};
}

function makeBorders(lines, style) {
  const rings = lines.map(deltas => {
    let y = 0, x = 0;
    const ring = [];
    for (let i = 0; i < deltas.length; i += 2) {
      y += deltas[i];
      x += deltas[i + 1];
      ring.push([y / 1e5, x / 1e5]);
    }
    return ring;
  });
  return L.polyline(rings, {pane: "boundaries", interactive: false, ...style});
}

function describe(node, label) {
  node.title = label;
  node.setAttribute("aria-label", label);
}

function showSelection() {
  $("compare").hidden = !selection;
  $("values").replaceChildren();
  if (!selection) return;
  years.forEach((item, i) => {
    const box = document.createElement("div");
    if (item === year) box.className = "active";
    box.textContent = item;
    const value = document.createElement("b");
    const bin = selection.bins[i];
    if (bin) {
      const dot = document.createElement("i");
      dot.style.background = palette[bin - 1];
      value.append(dot, ranges[bin - 1]);
    } else value.textContent = words[lang].absent;
    box.append(value);
    $("values").append(box);
  });
}

function showYear() {
  document.querySelectorAll("[data-year]").forEach(button => {
    button.setAttribute("aria-pressed", Number(button.dataset.year) === year);
  });
  document.title = words[lang].title + " · " + year;
  $("map").setAttribute("aria-label", document.title);
  showSelection();
}

function setPlaying(active) {
  clearInterval(timer);
  timer = active ? setInterval(() => changeYear(year === 2023 ? 2021 : year + 1), 4000) : null;
  $("play").setAttribute("aria-pressed", active);
  $("play").querySelector("path").setAttribute("d", active ? "M4 2h4v16H4z M12 2h4v16h-4z" : "M5 2L18 10L5 18Z");
  describe($("play"), active ? words[lang].pause : words[lang].play);
}

function translate() {
  const t = words[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-label]").forEach(node => node.textContent = t[node.dataset.label]);
  $("language").textContent = lang === "ko" ? "EN" : "한국어";
  $("language").lang = lang === "ko" ? "en" : "ko";
  describe($("language"), t.lang);
  describe($("close"), t.close);
  describe($("play"), timer ? t.pause : t.play);
  describe(document.querySelector(".leaflet-control-zoom-in"), t.zoomIn);
  describe(document.querySelector(".leaflet-control-zoom-out"), t.zoomOut);
  $("years").setAttribute("aria-label", t.years);
  showYear();
}

function changeYear(next) {
  const previous = year;
  year = next;
  for (const cell of cells) {
    const bin = cell.bins[year - 2021];
    if (bin !== cell.bins[previous - 2021]) cell.setStyle(paint(bin));
  }
  showYear();
  saveView();
}

let cells;
function start() {
  drawLegend();
  const map = L.map("map", {zoomSnap: 0.25, minZoom: 5, maxZoom: 18});
  const capital = () => map.setView([37.495, 126.93], $("map").clientWidth < 600 ? 9 : 10, {animate: false});
  const country = () => map.fitBounds([[33.1, 124.55], [38.65, 132]], {animate: false, padding: [10, 12]});
  $("capital").onclick = capital;
  $("country").onclick = country;
  const base = {
    streets: L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      className: "streets", attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
    }).addTo(map),
    satellite: L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
      attribution: 'Tiles &copy; <a href="https://www.esri.com/">Esri</a> · Maxar, Earthstar Geographics, GIS User Community'
    })
  };
  L.control.scale({imperial: false}).addTo(map);

  const pane = map.createPane("boundaries");
  pane.style.zIndex = 410;
  pane.style.pointerEvents = "none";
  translate();
  capital();
  cells = createCells();
  const overlays = {
    reports: L.featureGroup(cells).addTo(map),
    counties: makeBorders(borders[1], {color: "#233750", weight: 0.9, opacity: 0.53}).addTo(map),
    provinces: makeBorders(borders[0], {color: "#172f45", weight: 1.9, opacity: 0.85}).addTo(map),
    names: L.layerGroup(districts.map(([y, x, name]) => L.marker([y, x], {
      interactive: false, keyboard: false,
      icon: L.divIcon({className: "district", iconSize: [96, 18], html: name})
    })))
  };
  const outline = L.polygon([], {pane: "boundaries", fill: false, interactive: false,
    color: "#073246", weight: 3, smoothFactor: 0});
  const placePanel = () => {
    if (!selection) return;
    const point = map.latLngToContainerPoint(selection.getBounds().getCenter());
    $("compare").classList.toggle("above", point.y > map.getSize().y * 0.55);
  };
  map.on("moveend", placePanel);
  const select = cell => {
    selection = cell;
    if (cell) outline.setLatLngs(cell.getLatLngs()).addTo(map).bringToFront();
    else outline.remove();
    placePanel();
    showSelection();
  };
  overlays.reports.on("click", e => select(e.layer));
  $("close").onclick = () => select(null);
  $("layers").onchange = event => {
    const {name, value, checked} = event.target;
    if (name === "base") {
      for (const layer of Object.values(base)) layer.remove();
      base[value].addTo(map);
    } else {
      if (name === "reports" && !checked) select(null);
      if (checked) overlays[name].addTo(map);
      else overlays[name].remove();
    }
  };
  document.addEventListener("click", event => {
    if (!$("layers").contains(event.target)) $("layers").open = false;
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if ($("layers").open) $("layers").open = false;
    else select(null);
  });
  document.querySelectorAll("[data-year]").forEach(button => button.onclick = () => {
    setPlaying(false);
    changeYear(Number(button.dataset.year));
  });
  $("play").onclick = () => setPlaying(!timer);
  $("language").onclick = () => {
    lang = lang === "ko" ? "en" : "ko";
    translate();
    saveView();
  };
  new ResizeObserver(() => map.invalidateSize()).observe($("map"));
  $("status").hidden = true;
}

$("status").querySelector("a").href = "./PARK_ALL_" + year + "_MAP.html";
try {
  start();
} catch (error) {
  $("status").querySelector("p").textContent = "지도 로드 실패 · Map unavailable";
  console.error(error);
}
