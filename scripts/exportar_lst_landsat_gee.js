// QGIS-SJC — temperatura superficial Landsat, Collection 2 Level 2.
// Proposta inicial; executar e validar no Google Earth Engine.
// Verão: outubro do ano anterior a março do ano de referência.
// Inverno: abril a setembro do ano de referência.
// Limite fixo IBGE 2025 para permitir comparação espacial.
var sjc = ee.FeatureCollection('IBGE/MUNICIPIOS/V2025')
  .filter(ee.Filter.eq('CD_MUN', '3549904'));
var regiao = sjc.geometry();

Map.centerObject(sjc, 10);
print('Município selecionado', sjc);

function exportarLST(colecao, banda, inicio, fim, nome) {
  var cenas = ee.ImageCollection(colecao)
    .filterBounds(regiao)
    .filterDate(inicio, fim)
    .filter(ee.Filter.eq('PROCESSING_LEVEL', 'L2SP'));

  // QA_PIXEL bits 0–5: preenchimento, nuvens dilatadas,
  // cirrus (L8; não utilizado em L5), nuvens, sombras e neve.
  var lst = cenas.map(function(img) {
    var mascara = img.select('QA_PIXEL').bitwiseAnd(63).eq(0);
    return img.select(banda)
      .multiply(0.00341802).add(149).subtract(273.15)
      .rename('LST_C')
      .updateMask(mascara)
      .copyProperties(img, ['system:time_start']);
  });

  var temperatura = lst.median().clip(regiao);
  var observacoes = lst.count().unmask(0).clip(regiao)
    .rename('N_OBS');

  print(nome + ' — número de cenas', cenas.size());
  print(nome + ' — identificadores', cenas.aggregate_array('LANDSAT_PRODUCT_ID'));

  Map.addLayer(temperatura, {
    min: 15, max: 45,
    palette: ['313695','74add1','ffffbf','f46d43','a50026']
  }, nome, false);

  // Banda 1: mediana LST em °C; banda 2: número de observações válidas.
  // Grade alinhada à exportação SRTM de 30 m; resolução térmica nativa é menor.
  var saida = temperatura.addBands(observacoes)
    .toFloat().unmask(-9999, false);

  Export.image.toDrive({
    image: saida,
    description: nome,
    fileNamePrefix: nome,
    folder: 'QGIS_SJC',
    region: regiao,
    crs: 'EPSG:31983',
    crsTransform: [30, 0, 386460, 0, -30, 7476540],
    maxPixels: 1e9,
    fileFormat: 'GeoTIFF',
    formatOptions: {noData: -9999}
  });
}

var l5 = 'LANDSAT/LT05/C02/T1_L2';
var l8 = 'LANDSAT/LC08/C02/T1_L2';

exportarLST(l5, 'ST_B6', '2009-10-01', '2010-04-01', 'SJC_LST_2010_Verao');
exportarLST(l5, 'ST_B6', '2010-04-01', '2010-10-01', 'SJC_LST_2010_Inverno');
exportarLST(l8, 'ST_B10', '2021-10-01', '2022-04-01', 'SJC_LST_2022_Verao');
exportarLST(l8, 'ST_B10', '2022-04-01', '2022-10-01', 'SJC_LST_2022_Inverno');
