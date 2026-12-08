// Google Earth Engine (code.earthengine.google.com). Считает средний NDVI в круге вокруг каждой зоны.
// Метод как в Sairike et al., 2026: Landsat, 30 м, вегетационный сезон 15 июня - 15 августа.
// Запустите, скопируйте напечатанный JSON в public/data/zone-indicators.json.
// ВАЖНО: координаты зон в приложении приблизительные (не верифицированы). Поправьте их здесь и в src/data/zones.
var RADIUS_KM = 3;
var zones = {
  'experimental-field': [77.80, 50.43],
  'degelen': [78.05, 49.80],
  'balapan': [78.95, 49.95],
  'sary-uzen': [78.45, 49.75],
  'telkem': [79.05, 49.85]
};

function maskL(img) {
  var qa = img.select('QA_PIXEL');
  var m = qa.bitwiseAnd(1 << 3).eq(0).and(qa.bitwiseAnd(1 << 4).eq(0));
  return img.updateMask(m);
}
function ndviL5(img) {
  var s = img.select(['SR_B4', 'SR_B3']).multiply(0.0000275).add(-0.2);
  return s.normalizedDifference(['SR_B4', 'SR_B3']).rename('NDVI');
}
function ndviL8(img) {
  var s = img.select(['SR_B5', 'SR_B4']).multiply(0.0000275).add(-0.2);
  return s.normalizedDifference(['SR_B5', 'SR_B4']).rename('NDVI');
}
function composite(year) {
  var start = year + '-06-15', end = year + '-08-15';
  var col = year < 2013
    ? ee.ImageCollection('LANDSAT/LT05/C02/T1_L2').filterDate(start, end).map(maskL).map(ndviL5)
    : ee.ImageCollection('LANDSAT/LC08/C02/T1_L2').filterDate(start, end).map(maskL).map(ndviL8);
  return col.median();
}

var out = { generated: new Date().toISOString(), method: 'Landsat 5 TM (2003) / Landsat 8 OLI (2023) SR, median composite 15 Jun - 15 Aug, mean NDVI in circle', radiusKm: RADIUS_KM, zones: {} };
Object.keys(zones).forEach(function (id) {
  var geom = ee.Geometry.Point(zones[id]).buffer(RADIUS_KM * 1000);
  var r = {};
  [2003, 2023].forEach(function (y) {
    var v = composite(y).reduceRegion({ reducer: ee.Reducer.mean(), geometry: geom, scale: 30, maxPixels: 1e9 }).get('NDVI');
    r[y] = v;
  });
  out.zones[id] = { ndvi: r };
});
ee.Dictionary(out).evaluate(function (d) { print(JSON.stringify(d)); });
