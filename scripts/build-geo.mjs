/**
 * Menyiapkan aset peta provinsi Indonesia.
 *
 * Sumber GeoJSON: https://sp2kp.kemendag.go.id/data/indonesia-prov.geojson (1,25 MB)
 * File aslinya terlalu berat untuk dikirim ke browser, jadi di sini kita:
 *   1. sederhanakan garis pantai dengan Douglas-Peucker,
 *   2. buang pulau-pulau mikro yang tidak terlihat pada zoom nasional,
 *   3. bulatkan koordinat ke 3 desimal (~110 m, jauh di bawah 1 px pada peta ini).
 *
 * Jalankan: npm run build:geo
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const SOURCE = 'https://sp2kp.kemendag.go.id/data/indonesia-prov.geojson';
const OUT = path.join(process.cwd(), 'public', 'data', 'indonesia-prov.geojson');

/** Toleransi Douglas-Peucker dalam derajat. 0.012° ≈ 1,3 km. */
const TOLERANCE = 0.012;
/** Ring dengan luas di bawah ini (derajat persegi) dibuang. */
const MIN_RING_AREA = 0.0016;
const PRECISION = 3;

function perpendicularDistanceSq([px, py], [ax, ay], [bx, by]) {
  const dx = bx - ax;
  const dy = by - ay;
  if (dx === 0 && dy === 0) return (px - ax) ** 2 + (py - ay) ** 2;
  const t = ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy);
  const clamped = Math.max(0, Math.min(1, t));
  const cx = ax + clamped * dx;
  const cy = ay + clamped * dy;
  return (px - cx) ** 2 + (py - cy) ** 2;
}

/** Douglas-Peucker iteratif — rekursi bisa meledak pada ring dengan puluhan ribu titik. */
function simplify(points, toleranceSq) {
  if (points.length < 3) return points;
  const keep = new Uint8Array(points.length);
  keep[0] = 1;
  keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];

  while (stack.length) {
    const [first, last] = stack.pop();
    let maxDist = 0;
    let index = -1;
    for (let i = first + 1; i < last; i++) {
      const d = perpendicularDistanceSq(points[i], points[first], points[last]);
      if (d > maxDist) {
        maxDist = d;
        index = i;
      }
    }
    if (index !== -1 && maxDist > toleranceSq) {
      keep[index] = 1;
      stack.push([first, index], [index, last]);
    }
  }
  return points.filter((_, i) => keep[i]);
}

/** Luas ring versi shoelace, dipakai hanya untuk menyaring pulau mikro. */
function ringArea(ring) {
  let sum = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    sum += (ring[j][0] - ring[i][0]) * (ring[j][1] + ring[i][1]);
  }
  return Math.abs(sum / 2);
}

const round = (n) => Number(n.toFixed(PRECISION));

function processRing(ring) {
  if (ringArea(ring) < MIN_RING_AREA) return null;
  let simplified = simplify(ring, TOLERANCE ** 2);
  if (simplified.length < 4) return null;

  // Bulatkan lalu buang titik kembar yang muncul akibat pembulatan.
  const rounded = [];
  for (const [x, y] of simplified) {
    const pt = [round(x), round(y)];
    const prev = rounded[rounded.length - 1];
    if (!prev || prev[0] !== pt[0] || prev[1] !== pt[1]) rounded.push(pt);
  }
  if (rounded.length < 4) return null;

  // Pastikan ring tetap tertutup.
  const [fx, fy] = rounded[0];
  const [lx, ly] = rounded[rounded.length - 1];
  if (fx !== lx || fy !== ly) rounded.push([fx, fy]);
  return rounded.length >= 4 ? rounded : null;
}

function processPolygon(polygon) {
  // Ring pertama adalah cincin luar; kalau hilang, seluruh poligon ikut hilang.
  const outer = processRing(polygon[0]);
  if (!outer) return null;
  const holes = polygon.slice(1).map(processRing).filter(Boolean);
  return [outer, ...holes];
}

async function main() {
  process.stdout.write(`Mengunduh ${SOURCE} ...\n`);
  const res = await fetch(SOURCE, {
    headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/126.0.0.0 Safari/537.36' },
  });
  if (!res.ok) throw new Error(`Gagal mengunduh GeoJSON: HTTP ${res.status}`);
  const raw = await res.text();
  const geo = JSON.parse(raw);

  const features = [];
  for (const feature of geo.features) {
    const { type, coordinates } = feature.geometry;
    const polygons = type === 'Polygon' ? [coordinates] : coordinates;
    const kept = polygons.map(processPolygon).filter(Boolean);
    if (!kept.length) continue;

    features.push({
      type: 'Feature',
      properties: {
        kode: feature.properties.KODE_PROV,
        nama: feature.properties.PROVINSI,
      },
      geometry: kept.length === 1
        ? { type: 'Polygon', coordinates: kept[0] }
        : { type: 'MultiPolygon', coordinates: kept },
    });
  }

  features.sort((a, b) => a.properties.nama.localeCompare(b.properties.nama, 'id'));
  const out = JSON.stringify({ type: 'FeatureCollection', features });
  await fs.mkdir(path.dirname(OUT), { recursive: true });
  await fs.writeFile(OUT, out);

  const countPoints = (f) => {
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    return polys.reduce((sum, p) => sum + p.reduce((s, r) => s + r.length, 0), 0);
  };
  const points = features.reduce((sum, f) => sum + countPoints(f), 0);

  process.stdout.write(
    `Selesai: ${features.length} provinsi, ${points.toLocaleString('id-ID')} titik, ` +
      `${(raw.length / 1024).toFixed(0)} KB -> ${(out.length / 1024).toFixed(0)} KB\n`,
  );
}

main().catch((err) => {
  process.stderr.write(`${err.stack}\n`);
  process.exit(1);
});
