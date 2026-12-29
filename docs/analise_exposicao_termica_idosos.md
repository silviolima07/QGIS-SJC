# Análise da exposição térmica da população idosa em São José dos Campos

**Registro:** 12/12/2026  
**Atualização:** 29/12/2026  
**Status:** rasters Landsat de 2010 e 2022 obtidos e validados estruturalmente; integração e validação científica pendentes.

## Objetivo

Acrescentar ao projeto QGIS-SJC uma camada de ilhas de calor urbanas e cruzá-la com a distribuição da população de 60 anos ou mais e as áreas de influência das quatro Casas do Idoso (Centro, Norte, Sul e Leste). Identificar áreas de exposição térmica potencial e subsidiar a investigação de necessidades de atendimento e adaptação climática. Esta etapa é independente da definição de eventual projeto de mestrado.

## Distinção metodológica fundamental: temperatura da superfície × temperatura do ar

> **ATENÇÃO: todos os rasters Landsat LST do projeto representam temperatura da superfície terrestre, em °C, e não temperatura do ar.**

| Variável | O que representa | Fonte típica |
| --- | --- | --- |
| Temperatura da superfície (LST, Land Surface Temperature) | Temperatura radiométrica estimada das superfícies observadas pelo sensor — vegetação, solo, pavimento, telhados etc. | Sensor térmico Landsat / USGS |
| Temperatura do ar (Tar) | Temperatura atmosférica medida em condições padronizadas, normalmente por estação meteorológica | INMET, CETESB e outras estações |

As duas grandezas podem diferir substancialmente no mesmo local e horário; não são intercambiáveis. O raster sazonal contém a mediana das observações válidas de LST por pixel e não a máxima diária de temperatura do ar. Os mapas, tabelas, gráficos, legendas e conclusões devem indicar explicitamente **temperatura da superfície (°C)**, período de referência e estatística adotada.

**Exemplo real do projeto:** no GeoTIFF de verão de 2010 (outubro de 2009 a março de 2010), o valor máximo espacial da LST mediana sazonal foi 57,31 °C, em pixel com seis observações válidas. Onze pixels apresentaram LST igual ou superior a 55 °C. Isso não significa que a temperatura do ar atingiu 57,31 °C em São José dos Campos. A plausibilidade desse extremo deverá ser examinada nas cenas originais, na cobertura do solo e nos indicadores de qualidade do retrieval térmico. Não excluir valores apenas pela magnitude.

**Aplicação à população idosa:** LST é um indicador ambiental de exposição térmica potencial, não uma medida direta da exposição individual, sensação térmica, risco clínico ou saúde. Para avaliar conforto térmico e exposição humana com maior rigor, integrar, quando disponíveis, registros de temperatura do ar, umidade, vento, radiação e sombreamento, com compatibilidade espacial e temporal. Diferenciar também LST absoluta de intensidade da ilha de calor (diferença em relação a uma referência térmica definida).

Referências: [USGS Landsat 5 L2](https://developers.google.com/earth-engine/datasets/catalog/LANDSAT_LT05_C02_T1_L2), [USGS Landsat 8 L2](https://developers.google.com/earth-engine/datasets/catalog/LANDSAT_LC08_C02_T1_L2) e Ferreira, Pereira e Labaki (2021), [estudo em São José dos Campos](https://doi.org/10.1590/s1678-86212021000100504). Consulte [fontes e validações](fontes_de_dados.md) para detalhes dos arquivos.

## Bases e referências

| Fonte | Informação pretendida | Situação |
| --- | --- | --- |
| USGS Landsat 5 e 8 / GEE | LST sazonal, 2010 e 2022 | Quatro GeoTIFFs obtidos; validação estrutural concluída |
| [UrbVerde — USP](https://urbverde.iau.usp.br/mapa) | Temperatura da superfície e intensidade de ilhas de calor; investigar exportação e série histórica | Fonte identificada; dados locais não extraídos |
| [MapBiomas — Classificação de ilhas de calor](https://brasil.mapbiomas.org/iniciativas-e-produtos/cobertura-e-uso-da-terra/areas-urbanizadas/classificacao-da-ilha-de-calor/) | Classificação térmica por setor censitário | Alternativa; verificar arquivos, período e metodologia |
| [MapBiomas Atmosfera](https://brasil.mapbiomas.org/iniciativas-e-produtos/atmosfera/) | Séries ambientais históricas | Alternativa para etapa futura; avaliar resolução espacial |
| [IBGE — Censo 2022](https://www.ibge.gov.br/estatisticas/sociais/populacao/22827-censo-demografico-2022.html) | Malha censitária, população 60+ e densidade | Camadas existentes no projeto |
| QGIS-SJC | Localização das quatro Casas do Idoso e buffers de 500, 1.000 e 2.000 m | Camadas existentes no projeto |
| [UrbVerde — Coeficiente de Ilha de Calor](https://urbverde-educa.tawk.help/article/coeficiente-de-ilha-de-calor) | Referência metodológica para análise da exposição de grupos vulneráveis | Consultar e comparar antes de definir indicador |

Município: São José dos Campos, código IBGE 3549904. UrbVerde e MapBiomas são fontes de referência ainda sem raster local de ilhas de calor validado. Os quatro GeoTIFFs Landsat foram obtidos e validados estruturalmente; a classificação térmica e a integração por setor ainda estão pendentes.

## Roteiro de execução

- [ ] Inspecionar a UrbVerde e o MapBiomas, selecionar São José dos Campos e localizar a opção de exportação (GeoTIFF, GeoPackage, shapefile, GeoJSON ou tabela com código censitário).
- [ ] Registrar fonte, licença, versão, período de referência, resolução espacial, unidade, definição da variável, referência térmica e cobertura dos dados. Verificar a existência de valores ausentes.
- [ ] Guardar os dados brutos permitidos pela licença, preservando a origem e o dicionário; se o tamanho impedir versionamento, documentar o endereço e a forma de obtenção.
- [ ] Escolher um recorte térmico recente, preferencialmente próximo a 2022, ou explicitar a diferença temporal em relação ao censo.
- [ ] Importar a camada térmica no QGIS e harmonizar o SRC com SIRGAS 2000 / UTM 23S (EPSG:31983).
- [ ] Se a fonte fornecer dados por setor censitário de 2022, realizar junção pelo identificador completo; se raster, calcular estatísticas zonais por setor com tratamento de NoData. Se a malha for diferente, avaliar correspondência espacial em vez de assumir equivalência de códigos.
- [ ] Conferir correspondências, duplicidades, unidades e setores sem dados térmicos ou demográficos; manter ausência de informação distinta de zero.
- [ ] Cruzar intensidade térmica, `pop_60_mais`, `dens_idosos` e áreas de influência das Casas do Idoso. Calcular cobertura e evitar dupla contagem nas sobreposições de buffers.
- [ ] Produzir mapas de temperatura, densidade idosa e exposição potencial conjunta. Criar tabela de setores com indicadores e critérios transparentes de priorização.
- [ ] Documentar resultados, limitações, arquivos e procedimento reproduzível no README.

## Estrutura sugerida dos resultados

| Campo | Descrição |
| --- | --- |
| Código do setor | Identificador completo da malha de referência |
| pop_60_mais | Número de residentes de 60 anos ou mais |
| dens_idosos | Residentes 60+ por km² |
| temperatura_superficie | Temperatura de superfície, quando disponível (°C) |
| intensidade_termica | Diferença térmica segundo a metodologia da fonte (°C), quando disponível |
| classe_termica | Classe térmica da fonte ou classificação documentada |
| cobertura_buffer_2000m | Indicador ou proporção de área dentro da união dos buffers de 2 km |
| periodo_termico | Período de referência dos dados ambientais |
| qualidade_dados | Indicação de cobertura e lacunas |

Os nomes novos são sugestões, não campos já criados. Um setor com alta densidade idosa e alta intensidade térmica, fora das áreas de influência das Casas do Idoso, pode ser candidato à investigação prioritária. A classificação será definida após a inspeção das bases; não há limiares ou resultados reais estabelecidos nesta etapa.

## Limitações e possíveis extensões

- Temperatura de superfície não equivale à temperatura do ar nem à exposição individual. Ilhas de calor urbanas e ondas de calor são fenômenos distintos.
- O Censo 2022 descreve a população naquele período. Não usar a distribuição de 2022 como se fosse a distribuição de idosos de décadas anteriores.
- Buffers são aproximações de distância em linha reta; não medem acesso efetivo, capacidade de atendimento nem proteção térmica das Casas do Idoso.
- A sobreposição territorial identifica exposição potencial, não comprova adoecimento, mortalidade ou causalidade.
- Uma etapa futura poderá investigar séries históricas de temperatura, censos de 1991, 2000, 2010 e 2022, harmonização de malhas e registros agregados do DATASUS (SIH/SIM) por idade, período e território, condicionada à disponibilidade e compatibilidade. Não faz parte do escopo imediato.
- A eventual proposta de mestrado deve ser delimitada após a validação empírica das fontes, sem presumir tendências ou resultados.

## Produto esperado

Mapa temático e camada geográfica integrada, com tabela de indicadores por setor censitário, fontes, critérios, limitações e instruções para reprodução. Os arquivos térmicos já foram obtidos, mas ainda não foram integrados à camada censitária.
