# Registro de fontes e reprodutibilidade — QGIS-SJC

**Atualizado em:** 29/12/2026 (horário de Brasília)  
**Município-piloto:** São José dos Campos/SP — código IBGE 3549904.  
**Objetivo:** preservar a origem, o período de referência, a extração e a validação dos dados do estudo de acessibilidade da população 60+ a equipamentos públicos e exposição térmica.  
**Regra:** distinguir data de observação, publicação, download e processamento. A data de download não substitui a data de referência.

## 1. IBGE — Características Urbanísticas do Entorno dos Domicílios

**Portal utilizado (informado pelo pesquisador):** [Downloads do IBGE — Características Urbanísticas do Entorno dos Domicílios](https://www.ibge.gov.br/geociencias/organizacao-do-territorio/tipologias-do-territorio/24702-caracteristicas-urbanisticas-do-entorno-dos-domicilios.html?=&t=downloads).

- [Diretório oficial dos agregados do entorno](https://ftp.ibge.gov.br/Censos/Censo_Demografico_2022/Agregados_por_Setores_Censitarios_Caracteristicas_urbanisticas_do_entorno_dos_domicilios/).
- [Comunicado IBGE de 12/12/2025 — percentuais por setor censitário](https://www.ibge.gov.br/comunicados/45514).
- [Censo 2022 — dados demográficos](https://www.ibge.gov.br/estatisticas/sociais/populacao/22827-censo-demografico-2022.html).
- [Malha censitária 2022 — SP](https://geoftp.ibge.gov.br/organizacao_do_territorio/malhas_territoriais/malhas_de_setores_censitarios__divisoes_intramunicipais/censo_2022/setores/gpkg/UF/SP/).

**Referência:** Censo 2022; resultados de entorno divulgados em 2025; arquivos recebidos em 28/12/2026. O caminho exato de cada transferência original não foi capturado; os pontos de acesso acima permitem localizar os produtos pelos nomes no manifesto. 

| Produto | Granularidade | Estado |
| --- | --- | --- |
| Agregados de entorno: faces, moradores, domicílios (CSV ZIP) | Município e setor censitário, Brasil | Recebidos |
| Agregado municipal de demografia | Município, Brasil | Recebido |
| br_setores_entorno_cd2022.gpkg e br_setores_entorno_cd2022(in).csv | Setor censitário, Brasil | Recebidos |
| dicionarios_de_dados_entorno_2022.zip | Dicionários de faces, domicílios e pessoas | Recebido |
| Infraestrutura individual por face de quadra | Face de quadra | Pendente |
| Distância aos pontos de ônibus — arquivo de SP | Verificar no metadado do produto | Pendente |

**Procedimento:** baixar os arquivos originais e dicionários; filtrar CD_MUN = 3549904; associar os agregados setoriais à malha por código do setor como texto, preservando zeros; conferir chaves, duplicidades, ausências, denominadores e CRS. Para a análise comparativa nacional, usar as definições do IBGE, sem substituir os dados ausentes por zero.

**Validação realizada:** arquivo agregado municipal de faces contém 24.344 faces contabilizadas em SJC (variável V05400). Exemplos: 22.071 com calçada (V05421), 6.377 com rampa (V05427), 11.444 com obstáculo (V05424). Os agregados não permitem atribuir essas características a uma rua individual.

**Tentativa WFS de face de quadra (28/12/2026):** endpoint `https://geoservicos.ibge.gov.br/geoserver/CGEO/ows`, serviço WFS 1.0.0, tipo `CGEO:entorno_face_cd22_sp_4001`. O servidor não suportou retomada por byte ranges e retornou erro de pool de conexões mesmo com maxFeatures=1. Não afirmar indisponibilidade permanente. Nomes locais pretendidos: `ibge_entorno_face_quadra_sp_2026.zip` e `ibge_entorno_distancia_ponto_de_onibus_2026_sp.zip`; não confirmados como downloads válidos. O ano no nome local não prova o ano de observação.

## 2. Prefeitura de São José dos Campos — GeoSanja

- [Portal utilizado](https://geosanja.sjc.sp.gov.br/).
- [Manual oficial: serviços OWS](https://treinamento.sjc.sp.gov.br/course/view.php?id=113&section=14).
- [Manual oficial: camadas](https://treinamento.sjc.sp.gov.br/course/view.php?id=113&section=13).
- Endpoint WFS: `https://geo.sjc.sp.gov.br/v1/ows`.
- Extração validada: 28/12/2026, 15:53 (18:53 UTC, timestamp WFS 2026-12-28T18:53:56.848Z). Data de atualização cadastral não confirmada.

### Reprodução no Windows PowerShell

No GeoSanja, abrir **Informações → Serviços OWS**, copiar a URL WFS completa de visitante, sem publicar o token. Gerar um token novo conforme as regras de acesso do portal. Não versionar URLs que contenham autenticação, nem arquivos brutos de capabilities que possam conter credenciais.

```powershell
$url = Read-Host "Cole a URL completa do GetCapabilities"
([uri]$url).AbsolutePath  # esperado: /v1/ows
curl.exe -L --max-time 120 -o geosanja_wfs.xml "$url"
[xml]$xml = Get-Content .\geosanja_wfs.xml -Raw
$xml.WFS_Capabilities.FeatureTypeList.FeatureType | Select-Object Name, Title
$base = $url -replace 'GetCapabilities', 'GetFeature'
curl.exe -L --max-time 120 -o SJC_Apoio_Social.gml "${base}&typeNames=geoInterno:SASC"
```

WFS 2.0.0; resposta padrão GML. Validar que a raiz é FeatureCollection e que o número retornado coincide com o esperado. A extensão do arquivo não comprova o formato: a tentativa SHAPE-ZIP retornou ExceptionReport, com erro “Content is not allowed in prolog”; o GML funcionou. URLs incompletas e tokens malformados também causaram erros durante a investigação. Não tentar contornar controles de acesso.

### Catálogo obtido com acesso de visitante

| Tipo WFS | Estado em 28/12/2026 |
| --- | --- |
| geoInterno:SASC | GML recebido e validado |
| geoInterno:circunscricao | Catalogado |
| geoSJC:limiteMunicipal | Catalogado |
| geoSJC:municipiosVizinhos | Catalogado |
| geoSJC:perimetroUrbano | Catalogado |
| geoSJC:equipamentos_esportivos | Catalogado |
| geoInterno:espaco_canino | Catalogado |
| geoSJC:mosaico | Catalogado |
| geoSJC:poliesportivo | Catalogado |

Para baixar outra camada anunciada, substituir o typeNames e o nome de saída. Não constam nesse catálogo ciclovias, UBS, arborização ou calçadas; catálogo restrito não prova inexistência de outros serviços públicos.

**Validação de SJC_Apoio_Social.gml:** GDAL/OGR abriu o arquivo; 18 geometrias Point em EPSG:31983; 11 CRAS, 3 CREAS, 4 Casas do Idoso (Centro, Norte, Sul e Leste); campos nome, endereço, tipo, telefone e identificadores. Sem dados de capacidade ou atendimentos. A camada complementa os pontos usados anteriormente. Para reproduzir a inspeção: `ogrinfo -ro -al -so SJC_Apoio_Social.gml`. No QGIS, abrir o GML e, se necessário, exportar para GeoPackage.

Fontes municipais complementares a investigar: [Portal Árvores](https://arvores.sjc.sp.gov.br/) e [Portal de Dados Geográficos](https://www.sjc.sp.gov.br/carta-de-servicos/cidadaos/governanca/municipio/portal-de-dados-geograficos/).

## 3. MapBiomas — cobertura, vegetação e exposição térmica

- [Pasta de download utilizada](https://drive.google.com/drive/folders/1ecwgcUtc1YxxPNeWL1thJSk_0URFCUfu), Brasil, coverage/coverage-30m.
- GeoTIFFs de cobertura 2010 e 2022: downloads relatados pelo pesquisador; arquivos ainda não conferidos neste ambiente. Nomes esperados pelo padrão observado: coverage_coverage-30m_2010.tif e coverage_coverage-30m_2022.tif. Confirmar coleção, metadados, códigos de classes e checksums antes de analisar.
- [MapBiomas — classificação de ilhas de calor](https://brasil.mapbiomas.org/iniciativas-e-produtos/cobertura-e-uso-da-terra/areas-urbanizadas/classificacao-da-ilha-de-calor/). ZIP de estatísticas territoriais Coleção 10.1 recebido em 28/12/2026; não equivale à camada espacial. Período 2020–2024, verão e inverno.
- Asset GEE consultado: `projects/mapbiomas-public/assets/brazil/lulc/collection10_1/mapbiomas_brazil_collection10_1_urban_heat_island_classification_v1`. Retornou erro de inexistência ou ausência de acesso; raster ainda não obtido.
- [UrbVerde](https://urbverde.iau.usp.br/mapa): indisponível na tentativa do pesquisador; não assumir falha permanente.
- Alternativa futura: Landsat 5 (2010), Landsat 8/9 (2022), temperatura de superfície (LST), com máscaras, períodos sazonais comparáveis e metodologia a validar. Cobertura do solo e declividade não são, por si, medições de temperatura.

**Atualização de 29/12/2026 — classificação térmica:** [visualização de São José dos Campos na plataforma MapBiomas](https://plataforma.mapbiomas.org/projects/mapbiomas/brazil?tl%5Bid%5D=24&tl%5BthemeKey%5D=urbano-copia-5a0coe&tl%5BsubthemeKey%5D=urbano-copia-5a0coe_heat-island-classification-v3msg1&tl%5BpixelValues%5D%5B%5D=1&tl%5BpixelValues%5D%5B%5D=2&tl%5BpixelValues%5D%5B%5D=3&tl%5BlegendKey%5D=urban-heat-island-classification-84432o&t%5BregionKey%5D=brazil&t%5Bids%5D%5B%5D=b2273816-5935-40a4-b2b1-7db710b81136&t%5BdivisionCategoryId%5D=230). A interface exibiu as três classes relativas à média municipal, mas sem identificar a estação. A URL compartilhada não inclui parâmetro explícito de estação ou ano. A tentativa de criar GeoTIFF apresentou Ano: undefined e menu sem opção de download; não houve confirmação de arquivo gerado. A documentação oficial informa agregação 2020–2024, verão (outubro a março) e inverno (abril a setembro), com instabilidades conhecidas de download. Não atribuir estação por suposição. O produto de vegetação urbana 2010 foi informado como baixado pelo pesquisador, ainda sem validação do arquivo.

### Vegetação urbana — Coleção 11, São José dos Campos, 2022

- Fonte: [MapBiomas — Vegetação urbana](https://brasil.mapbiomas.org/iniciativas-e-produtos/cobertura-e-uso-da-terra/areas-urbanizadas/vegetacao-urbana/) e [plataforma](https://plataforma.brasil.mapbiomas.org/).
- Obtenção: 28/12/2026, via plataforma MapBiomas, Criar análise → território São José dos Campos/SP → Urbano / Vegetação urbana → ano 2022 → exportação do raster. Captura da interface indicava Coleção 11 e municípios IBGE 2025 como recorte; não confundir o ano do recorte territorial com o ano da vegetação.
- ZIP: `mapbioma_sjc_vegetacao_urbana_2022.zip` (61.527 bytes), SHA-256 `89a4ab535d510798eed5492c65fbba116683807a9a535bcf4a0fa704db7d1355`.
- Arquivos internos: `2022_urbano-copia-5a0coe_vegetacao-urbana-s2sl02_b2273816-5935-40a4-b2b1-7db710b81136.tif` e seu `.tif.aux.xml`, que contém os nomes das classes. Preservar ambos ao descompactar.
- Validação com GDAL: GeoTIFF de uma banda, 1.474 colunas × 1.854 linhas, EPSG:4326, pixel de 0,00026949458523585647 grau nos dois eixos (aproximadamente 30 m na direção norte-sul; distância leste-oeste depende da latitude), origem (-46.11348797429264, -22.81163866187431), NoData = 0.
- Contagem bruta: 251.582 pixels classificados; 2.481.214 pixels NoData. Classes conforme legenda incorporada:

| Código | Classe | Pixels |
| --- | --- | ---: |
| 1 | Vegetação intraurbana | 2.807 |
| 2 | Maciços vegetais urbanos e vegetação periurbana | 88.716 |
| 3 | Área urbanizada não vegetada | 160.059 |

Não tratar NoData como área sem vegetação. Para juntar ao estudo, reprojetar para EPSG:31983 usando vizinho mais próximo (classes categóricas), definir a grade de análise e conferir a sobreposição com os setores. Contagens na grade geográfica não são diretamente hectares, nem proporções da área municipal total. Vegetação urbana 2010 ainda pendente.

### Plano de extração térmica Landsat — 29/12/2026

Script de exportação: [scripts/exportar_lst_landsat_gee.js](../scripts/exportar_lst_landsat_gee.js), preparado e ainda não executado/validado. Fonte USGS via GEE: [Landsat 5 C2 L2](https://developers.google.com/earth-engine/datasets/catalog/LANDSAT_LT05_C02_T1_L2), [Landsat 8 C2 L2](https://developers.google.com/earth-engine/datasets/catalog/LANDSAT_LC08_C02_T1_L2), limite fixo [IBGE 2025](https://developers.google.com/earth-engine/datasets/catalog/IBGE_MUNICIPIOS_V2025). Mantém Landsat 8 sozinho em 2022 no primeiro teste para evitar combinar diferentes frequências de aquisição; Landsat 9 é alternativa a avaliar. Verão: outubro do ano anterior a março; inverno: abril a setembro. Mediana dos pixels válidos em °C, máscara QA_PIXEL bits 0–5, produto L2SP; exportação de duas bandas (LST_C, N_OBS), NoData -9999 e grade EPSG:31983 alinhada ao SRTM. O pixel exportado de 30 m não representa a resolução térmica nativa. Avaliar cobertura, número de observações, incerteza e comparabilidade de sensores antes de inferir tendências. Referência acadêmica local: Ferreira, Pereira e Labaki (2021), [DOI 10.1590/s1678-86212021000100504](https://doi.org/10.1590/s1678-86212021000100504); o script não reproduz exatamente o método do artigo. A classificação de ilhas de calor requer definição adicional de referência térmica urbana/não urbana.

### Validação dos GeoTIFFs Landsat — 29/12/2026

> **Atenção:** LST (°C) é temperatura de superfície, não temperatura do ar. O máximo de 57,31 °C é o máximo espacial da mediana sazonal da superfície, em pixel com seis observações válidas, não uma máxima meteorológica. Veja a [distinção metodológica e regras de interpretação](analise_exposicao_termica_idosos.md#distinção-metodológica-fundamental-temperatura-da-superfície--temperatura-do-ar).

Arquivos entregues pelo pesquisador em `QGIS_SJC_TIF.zip` (26.229.846 bytes, SHA-256 `6946c8e3b5bd29efc2ea1899251e6b0dfab79a56e7a3c926bacbdb9cf1158045`). Integridade ZIP confirmada; os dois arquivos SRTM contidos no ZIP correspondem byte a byte aos hashes já registrados. Os quatro rasters LST foram abertos com GDAL e têm duas bandas float32 esperadas (temperatura superficial em °C e número de observações válidas), NoData -9999, EPSG:31983, 1326 × 1809 pixels, geotransformação [386460, 30, 0, 7476540, 0, -30]. As seis grades estão alinhadas exatamente. A referência de cobertura é a máscara de 1.225.377 pixels válidos do SRTM; nenhum pixel LST válido reside fora dela.

| Arquivo | Pixels LST válidos | Cobertura relativa ao SRTM | Mín °C | Máx °C | Média °C | Mediana °C | Mediana N_OBS | Pixels válidos com N_OBS < 3 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| SJC_LST_2010_Inverno.tif | 1225229 | 99,9879% | 14,36 | 43,40 | 24,81 | 24,96 | 3 | 11,41% |
| SJC_LST_2022_Verao.tif | 1224791 | 99,9522% | 16,31 | 52,75 | 29,37 | 28,97 | 3 | 14,21% |
| SJC_LST_2010_Verao.tif | 1225377 | 100,0000% | 3,94 | 57,31 | 31,63 | 31,77 | 5 | 25,04% |
| SJC_LST_2022_Inverno.tif | 1225366 | 99,9991% | 10,55 | 39,83 | 22,79 | 22,76 | 8 | 0,02% |

Estatísticas calculadas sobre toda a área municipal rasterizada, inclusive áreas rurais, sem ponderação demográfica. São estatísticas espaciais da mediana sazonal por pixel, e não médias meteorológicas do ar. O verão 2010 apresenta valores extremos (3,94–57,31 °C), merecendo controle de qualidade local. Não há pixel LST válido com zero observações. O número de observações difere entre sensores e estações; solicitar também a lista de cenas exibida no Console GEE para rastreabilidade exata (ainda não recebida).

Comparação exploratória em pixels com LST válida em ambos os anos, sempre 2022 menos 2010: verão -2,26 °C (1.224.791 pixels pareados), inverno -2,02 °C (1.225.220). Com filtro exploratório de pelo menos três observações válidas em ambos os anos: verão -2,49 °C (820.522 pixels), inverno -1,97 °C (1.085.308 pixels). O limiar é provisório; não comprova qualidade suficiente ou comparabilidade climática. Essas diferenças não estabelecem tendência climática, mudança da intensidade da ilha de calor, nem redução de exposição da população. Para isolar o efeito urbano, definir referência não urbana comparável, verificar distribuição temporal das observações, qualidade da recuperação de temperatura e diferenças instrumentais; considerar séries de múltiplos anos e recortes urbanos consistentes.

| Arquivo | Bytes | SHA-256 |
| --- | ---: | --- |
| `SJC_LST_2010_Inverno.tif` | 4984373 | `84e1009cfe805621e8a997b538f7d279dd4365bf6435d6b13394b399d5a58d0f` |
| `SJC_LST_2022_Verao.tif` | 5073303 | `183921ddb7813248c332c5dc2ab90417a655daa7fe650661c348757edb7e6633` |
| `SJC_LST_2010_Verao.tif` | 5165137 | `c0e1af222d61116863bc0ae438e8974b7d9bfac83e4f216be1b98a86b8027866` |
| `SJC_LST_2022_Inverno.tif` | 5505670 | `379b9f477ea4f8502617158b6af54883c1bd4b6fb308b4763437963f27e7356a` |

Status do script: exportação concluída e arquivos validados estruturalmente; validação científica, definição de referência térmica e análise por setor censitário ainda pendentes.

## 4. NASA SRTM — topografia e declividade via Google Earth Engine

- [Google Earth Engine Code Editor](https://code.earthengine.google.com/).
- [Catálogo SRTM](https://developers.google.com/earth-engine/datasets/catalog/USGS_SRTMGL1_003), asset `USGS/SRTMGL1_003`.
- Referência do levantamento SRTM: 2000; extração em 28/12/2026. Não confundir com dados altimétricos medidos em 2010, 2022 ou 2026.
- Procedimento registrado: carregar elevação, derivar declividade com `ee.Terrain.slope(elevacao)`, recortar pelo limite municipal (código IBGE 3549904), exportar para Google Drive via Export.image.toDrive, pasta QGIS_SJC, GeoTIFF float32, scale 30, crs EPSG:31983. Exemplo de script foi discutido na conversa; a versão exata da camada municipal usada no script executado não foi capturada, devendo ser confirmada antes da reprodução pixel a pixel.
- Arquivos validados: ambos com 1.326 colunas × 1.809 linhas, pixels de 30 m, mesma origem de grade (386460,7476540), EPSG:31983, 1.225.377 pixels finitos. Elevação: 521–2033 m; declividade: 0–69,87 graus. Fora da região recortada há NaN, sem NoData explícito. Tratar NaN explicitamente e preservar zero válido na declividade.

## 5. ObservaVix — referência de painel, não dado de SJC

[ObservaVix — Entorno dos Domicílios, Prefeitura de Vitória](https://observavix.vitoria.es.gov.br/painel/85). ZIP recebido em 28/12/2026. Dez CSVs com percentuais municipais do Censo 2022, sem código de setor, face ou geometria. Alguns percentuais não somam 100%; não utilizar como dados de SJC. Usar apenas como referência de indicadores e apresentação.

## 6. Manifesto de arquivos recebidos

Tamanho em bytes e SHA-256 medidos nas cópias recebidas em 28/12/2026. Hashes identificam o conteúdo recebido; não constituem certificação de integridade contra o servidor de origem. Dados originais grandes não são incluídos neste commit. As cópias com sufixo (1) do GPKG e CSV percentuais do IBGE têm hashes idênticos aos respectivos originais. Não devem ser contabilizadas duas vezes.

| Arquivo | Bytes | SHA-256 |
| --- | ---: | --- |
| `Agregados_por_municipios_demografia_BR_2022.zip` | 504968 | `a680cd67c930ca0ad07c8b566719fb606346aca6c5b2f456e3ce9ceb488e0602` |
| `Agregados_por_municipios_entorno_domicílios_BR_2022.zip` | 412287 | `f421b8199f99597e4edfd1efeb1f86ba2c00edc14694d9730f34a2c739ad3d06` |
| `Agregados_por_municipios_entorno_faces_BR_2022.zip` | 388380 | `066bf8be22256d26906a35b2ef6724fe178ffa6c4593c39cf906c5bf02736096` |
| `Agregados_por_municipios_entorno_moradores_BR_2022.zip` | 445257 | `438dcaffe0ce5e59eea46d2837a59f69564725974f2380a8d4188bebaca48863` |
| `Agregados_por_setores_entorno_domicílios_BR_2022.zip` | 11890606 | `945ad03f2cca535c51b8956188ed9a7e3e017caa5ae2a79449e2202d359ffa60` |
| `Agregados_por_setores_entorno_faces_BR_2022.zip` | 10319175 | `ad654f2cc4680c6fbfbb0d9bf1b58fea3e690f3b0e873fcc9e2815c1f4212a4b` |
| `Agregados_por_setores_entorno_moradores_BR_2022.zip` | 13000482 | `76979c0b020f4913d46336a53591cfaa219372b0076f4282e768da7d8abb774a` |
| `Entorno dos Domicílios - Censo IBGE - dados.zip` | 3424 | `9eda8c18493a7235850c49659d3fcc7b0d7ab832a3937877382f674f9e37e0ca` |
| `MAPBIOMAS-BRAZIL-URBAN-HEAT-ISLAND-COLLECTION_10.1-WEBSITE_TERRITORIES.zip` | 1086162 | `d6b6c9d283a333dc476b3e3dfb166ce691de69f818ae43dcd4c4e72213525271` |
| `SJC_Apoio_Social.gml` | 11197 | `b559d3ff23f74f4aaef263e1d50adf6d707051de557ccbe7624552bec419e0f2` |
| `SJC_Declividade_SRTM.tif` | 4246449 | `dfa5363e32db75aa4869b32da87d436a49033e586a83c85a66b1beccfc928fe4` |
| `SJC_Elevacao_SRTM.tif` | 1759450 | `00214eeef125c486bd8fe532aa6b2c532f2cc675f5c714f48ef172601b914da0` |
| `br_setores_entorno_cd2022.gpkg` | 362655744 | `9d892ac941b4294f4c52b7b27665df1d8be1a2dd9a6ee658404160684f42a0f4` |
| `dicionarios_de_dados_entorno_2022.zip` | 27093 | `eda4e2c9968e753fa2c158380ae537c284ccbddde5b74a6d5fec0b3c2250d1b4` |
| `br_setores_entorno_cd2022(in).csv` | 72672163 | `8088c5bfd434f5c8935319d88a5789904409b1859f36c7c6648cfffdfd290273` |

Para conferir um arquivo no Windows:

```powershell
Get-FileHash -Algorithm SHA256 "SJC_Apoio_Social.gml"
```

## 7. Regras para futuras aquisições e análise

A cada nova coleta, registrar produtor, URL/endpoint, consulta e filtros, nome do arquivo, referência temporal, data/hora de aquisição, versão/coleção, CRS/resolução, unidade, granularidade, licença/termos de uso (quando confirmados), quantidade de registros, hash e resultados dos testes. Os termos específicos de redistribuição de cada produto ainda devem ser conferidos antes de publicar arquivos originais.

Usar bases nacionais primeiro (IBGE, MapBiomas, SRTM, futura rede viária, CNES e SUAS); complementos municipais podem variar. Para análise retrospectiva, não atribuir características registradas em 2022 ou cadastro extraído em 2026 a 2010 sem evidência. Cruzamentos 2010/2022 requerem harmonização dos setores censitários. Dados locais de atendimento e capacidade seguem pendentes. Distâncias futuras serão calculadas pela rede de deslocamento, sem confundir buffers com acessibilidade real. Identificar a versão histórica da malha viária, verificar conectividade e registrar critérios de inclinação e exposição térmica.

Fontes e metodologia anteriores: [projeto](../README.md), [inventário de pesquisa](pesquisa_inteligencia_geoespacial_idosos.md) e [exposição térmica](analise_exposicao_termica_idosos.md).
