# QGIS

## Tema: Densidade da população de 60 anos ou mais em São José dos Campos

## Referência: https://www.ead.pr.gov.br/my/courses.php

Estudo introdutório de Sistema de Informação Geográfica (SIG), feito por Silvio Lima no QGIS com dados do Censo Demográfico 2022. O objetivo foi mapear a densidade da população de 60 anos ou mais por setor censitário nas áreas urbanas e rurais do município.

## Etapas do estudo

1. **Coleta.** A primeira tentativa foi obter os dados demográficos pela API do IBGE. A tentativa não forneceu os dados necessários para o estudo. O endpoint consultado e o motivo da falha não foram registrados. O trabalho prosseguiu com o download de um CSV do IBGE.
2. **Preparação no QGIS.** Foram usadas a tabela demográfica do CSV e a camada com os limites dos setores censitários de São José dos Campos. Os registros demográficos foram associados aos respectivos setores para permitir a análise no mapa.
3. **Cálculo.** O campo `pop_60_mais` fornece o número de pessoas de 60 anos ou mais. O campo `area_km2` fornece a área do setor em quilômetros quadrados. O resultado foi registrado em `dens_idosos`, em pessoas de 60 anos ou mais por km².
4. **Conferência.** A divisão foi refeita manualmente em um setor urbano e um rural. Os dois resultados conferiram com a tabela após arredondamento para duas casas decimais.
5. **Simbologia.** As camadas urbana e rural receberam cinco classes graduadas cada, com faixas próprias. Os setores sem informação de densidade foram destacados em cinza.
6. **Layout.** O mapa final foi montado no QGIS com título, escala gráfica, seta de norte, legenda separada por área e créditos do IBGE e do OpenStreetMap.

## Cálculo e conferência

A expressão abaixo permite reproduzir a divisão na Calculadora de campo do QGIS. Área nula ou inválida produz um valor nulo. Se a quantidade de pessoas for zero e a área for válida, a densidade será zero.

```qgis
CASE
  WHEN "area_km2" > 0
  THEN "pop_60_mais" / "area_km2"
END
```

| Área | Pessoas de 60 anos ou mais | Área do setor (km²) | Densidade conferida (pessoas/km²) |
| --- | ---: | ---: | ---: |
| Urbana | 28 | 9,856800250750672 | 2,84 |
| Rural | 9 | 3,438848060073818 | 2,62 |

Os exemplos verificam a divisão em dois registros. A área dos polígonos não foi validada de forma independente nesses exemplos.

## Leitura do mapa

Faixas exibidas nos rótulos do layout final, com arredondamento.

| Classe | Setores urbanos | Setores rurais |
| --- | ---: | ---: |
| 1 | 0 a 1475 | 0 a 2,2 |
| 2 | 1475 a 4650 | 2,2 a 7,8 |
| 3 | 4650 a 10441 | 7,8 a 19,9 |
| 4 | 10441 a 20658 | 19,9 a 110,9 |
| 5 | 20658 a 37875 | 110,9 a 202 |

As cores mostram as diferenças de densidade dentro de cada grupo. Para comparar setores urbanos e rurais, consulte os valores numéricos. A densidade por km² mede a concentração espacial da população de 60 anos ou mais. A proporção de idosos na população total é outro indicador.

## Fontes

**Registro de proveniência e reprodutibilidade:** [Fontes de dados e procedimentos de extração](docs/fontes_de_dados.md) — URLs, datas de referência, arquivos, comandos, validações e pendências (atualizado em 28/12/2026).

- Dados demográficos e limites dos setores censitários do [IBGE — Censo Demográfico 2022](https://www.ibge.gov.br/estatisticas/sociais/populacao/22827-censo-demografico-2022.html).
- Mapa de fundo © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

Esta versão reúne a documentação do estudo. O CSV original, o projeto do QGIS e o mapa exportado poderão ser acrescentados quando os arquivos estiverem disponíveis.

## Localização das Casas do Idoso e análise espacial

O estudo foi ampliado com a localização das quatro Casas do Idoso de São José dos Campos: Centro, Norte, Sul e Leste.

Foram criadas áreas de influência (buffers) com raios de 500, 1.000 e 2.000 metros, utilizando o sistema de referência SIRGAS 2000 / UTM 23S (EPSG:31983).

### Mapa temático

![Distribuição da população idosa e áreas de influência das Casas do Idoso](mapas/densidade_idosos_sjc.png)

### Resultados preliminares

- Concentração das quatro unidades nas áreas urbanizadas do município.
- Sobreposição parcial das áreas de influência de 2.000 metros entre unidades vizinhas.
- Identificação de setores rurais com densidade moderada e alta de idosos fora das áreas de influência consideradas.
- Identificação de 98 setores censitários sem informação de densidade, sendo 80 urbanos e 18 rurais.

### Limitações

Os buffers representam distâncias em linha reta, não considerando a malha viária, o transporte público, o tempo de deslocamento ou a capacidade de atendimento das unidades.

A população potencialmente atendida ainda não foi quantificada.

### Trabalhos futuros

- Estimar a população idosa dentro e fora das áreas de influência.
- Investigar a aplicação de Machine Learning na projeção demográfica.
- Desenvolver uma metodologia de apoio à localização de equipamentos públicos, replicável em outros municípios.

### Próximos passos — investigação das bases nacionais do SUAS

**Prioridade imediata:** verificar se os dados nacionais permitem avançar no estudo das Casas do Idoso sem depender de solicitações individuais à prefeitura, tornando a metodologia replicável em outros municípios.

- [ ] Acessar o [Censo SUAS — Bases e Resultados](https://aplicacoes.mds.gov.br/snas/vigilancia/), o [Observatório do Censo SUAS 2024](https://paineis.mds.gov.br/public/extensions/observatorio-do-censo-suas-2024/index.html) e o [CadSUAS](https://aplicacoes.mds.gov.br/cadsuas).
- [ ] Obter as bases nacionais de Centros de Convivência em CSV/XLSX, com seus dicionários, verificando as edições mais recentes e as séries históricas.
- [ ] Filtrar São José dos Campos (código IBGE 3549904) e identificar as quatro Casas do Idoso: Centro, Norte, Sul e Leste, conferindo nomes, endereços e identificadores com os dados do QGIS.
- [ ] Verificar quais variáveis públicas estão disponíveis: capacidade, usuários distintos, atendimentos, faixa etária, atividades, equipes, origem territorial dos usuários e histórico. Investigar CRAS e SISC para complementar o levantamento.
- [ ] Avaliar qualidade, cobertura e lacunas das bases e determinar quais informações podem ser obtidas sem depender da prefeitura. Solicitar dados municipais agregados apenas quando indispensáveis.
- [ ] Identificar municípios brasileiros com serviços equivalentes e avaliar a replicabilidade da metodologia.
- [ ] Integrar os registros validados ao QGIS e, em etapa posterior, analisar os censos históricos, acessibilidade pela rede viária, projeções demográficas e otimização da localização de equipamentos.

O relatório municipal de 2020 identificado na pesquisa anterior registra as quatro Casas do Idoso na categoria Centro de Convivência do CadSUAS. Os dados individuais atuais e a capacidade de atendimento ainda precisam ser extraídos e conferidos.

**Documentação complementar:** [Inteligência geoespacial aplicada ao envelhecimento populacional](docs/pesquisa_inteligencia_geoespacial_idosos.md) — descobertas, referências, inventário das bases, hipóteses de pesquisa, proposta de produto e roteiro de trabalho.

### Etapa planejada — ilhas de calor e exposição térmica da população idosa

**Status:** rasters Landsat de 2010 e 2022 obtidos e validados estruturalmente em 29/12/2026; análise espacial e validação científica pendentes.

> **Importante:** os rasters Landsat medem temperatura da superfície terrestre (LST), não temperatura do ar. A sobreposição com a população idosa indica exposição térmica ambiental potencial, não sensação térmica ou exposição individual. [Entenda a distinção metodológica](docs/analise_exposicao_termica_idosos.md#distinção-metodológica-fundamental-temperatura-da-superfície--temperatura-do-ar).

Acrescentar uma camada de ilhas de calor urbanas ao mapa de densidade da população de 60 anos ou mais, relacionando os indicadores térmicos aos setores censitários do Censo 2022 e às áreas de influência das quatro Casas do Idoso.

- [ ] Obter e validar dados térmicos de São José dos Campos na [UrbVerde — USP](https://urbverde.iau.usp.br/mapa) ou no [MapBiomas — Ilhas de calor](https://brasil.mapbiomas.org/iniciativas-e-produtos/cobertura-e-uso-da-terra/areas-urbanizadas/classificacao-da-ilha-de-calor/).
- [ ] Verificar período, resolução, formato de exportação e compatibilidade com a malha censitária de 2022.
- [ ] Importar a camada no QGIS, realizar junção por setor censitário ou estatísticas zonais e validar os resultados.
- [ ] Identificar setores com maior concentração de idosos, maior intensidade térmica e eventual ausência de cobertura pelos buffers de 2 km das Casas do Idoso.
- [ ] Gerar mapa temático, tabela de indicadores, documentação das fontes e metodologia reproduzível.

O produto indicará exposição potencial, não impacto comprovado na saúde. Séries históricas e integração com dados de saúde poderão ser investigadas posteriormente, após avaliação da viabilidade e da compatibilidade temporal e espacial.

**Documentação da etapa:** [Análise da exposição térmica da população idosa](docs/analise_exposicao_termica_idosos.md) — objetivos, fontes de dados, roteiro, indicadores e limitações. Os quatro arquivos Landsat já foram obtidos e validados estruturalmente; a integração com o projeto QGIS e os setores censitários ainda está pendente.

### Reprodução do estudo

O repositório disponibiliza o projeto QGIS, o GeoPackage, as coordenadas das Casas do Idoso e o mapa temático.

Para reproduzir o estudo, clone o repositório e abra o arquivo `projeto/Censo_2022.qgz` no QGIS. Os caminhos das camadas foram configurados como relativos.
