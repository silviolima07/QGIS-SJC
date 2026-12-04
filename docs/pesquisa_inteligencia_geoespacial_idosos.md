# Inteligência geoespacial aplicada ao envelhecimento populacional

**Registro de pesquisa exploratória — 03/12/2026**  
**Projeto:** QGIS-SJC | **Cidade piloto:** São José dos Campos (SP)  
**Status:** estudo preparatório para uma possível proposta de mestrado, ainda não aprovado academicamente.

## 1. Contexto e resultados do estudo inicial

O [estudo em QGIS](../README.md) mapeou a densidade da população de 60 anos ou mais por setor censitário em São José dos Campos, separando áreas urbanas e rurais. Foram georreferenciadas as Casas do Idoso Centro, Norte, Sul e Leste, com buffers de 500, 1.000 e 2.000 metros (SIRGAS 2000 / UTM 23S, EPSG:31983).

A análise mostrou sobreposição parcial das áreas de influência, especialmente entre Norte e Centro, e setores fora dos buffers. Existem 98 setores sem informação de densidade (80 urbanos e 18 rurais). A população potencialmente coberta ainda não foi quantificada. Distâncias em linha reta não comprovam acessibilidade real, suficiência de atendimento nem necessidade de uma nova unidade.

A prefeitura já disponibiliza o [GeoSanja](https://www.sjc.sp.gov.br/servicos/urbanismo-e-sustentabilidade/planejamento-urbano/inteligencia-territorial-e-geoprocessamento/). O objetivo não é reproduzir esse mapa, mas avançar para planejamento preditivo e apoio à decisão.

## 2. Questão de pesquisa e produto

**Título provisório:** Inteligência geoespacial aplicada ao planejamento de serviços públicos diante do envelhecimento populacional.

**Questão:** como integrar dados demográficos, geográficos e socioassistenciais para identificar necessidades atuais e futuras de serviços de convivência destinados a idosos e apoiar decisões de expansão?

**Produto proposto:** plataforma replicável de diagnóstico, projeção, simulação e recomendação territorial, inicialmente validada com as Casas do Idoso de São José dos Campos e depois aplicada a outro município.

| Nível | Pergunta |
| --- | --- |
| Descritivo | Onde estão os idosos e os equipamentos? |
| Diagnóstico | Quais regiões apresentam baixa acessibilidade ou oferta insuficiente? |
| Preditivo | Onde a população idosa poderá crescer até 2030, 2035 ou 2040? |
| Prescritivo | Onde ampliar ou implantar serviços considerando cobertura, equidade e restrições? |

Possíveis módulos: acessibilidade por tempo de deslocamento, projeções demográficas, otimização da localização, vulnerabilidade territorial e simulação de ampliação de unidades. Visão computacional para expansão urbana, clustering espacial e consultas em linguagem natural são extensões opcionais, não requisitos do MVP.

Referências para comparação de funcionalidades e investigação de originalidade: [Projeto Acesso a Oportunidades (IPEA)](https://ipea.gov.br/acessooportunidades/), [Plataforma Vizinhança (IMDS)](https://vizinhanca.imdsbrasil.org/) e GeoSanja. A originalidade acadêmica depende de revisão bibliográfica e análise de soluções existentes.

## 3. Descoberta: abrangência nacional dos serviços

O [Serviço de Convivência e Fortalecimento de Vínculos (SCFV)](https://www.gov.br/mds/pt-br/acoes-e-programas/SUAS/servicos-e-programas/convivencia-e-fortalecimento-de-vinculos) integra a proteção social básica do SUAS e atende diferentes faixas etárias, incluindo idosos. Pode ser ofertado em centros de convivência ou diretamente em CRAS, entre outras modalidades. Nem todo SCFV atende idosos, nem toda iniciativa municipal para idosos necessariamente integra o SCFV.

Segundo o [IBGE — MUNIC 2013](https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/14609-asi-munic-2013-numero-de-centros-de-referencia-em-assistencia-social-aumenta-449-de-2009-a-2013), 2.529 municípios (45,4%) declararam centros de convivência destinados a idosos, totalizando 3.861 unidades. Em 2009, eram 1.116 municípios e 1.239 unidades. Estes são números históricos, não a cobertura atual.

Em discussões anteriores foram identificados levantamentos de 2018 e 2025 sobre a oferta de convivência e do SCFV. Como os universos e as faixas etárias não são necessariamente comparáveis, não devem ser utilizados como contagem atual de centros exclusivos para idosos sem extração e validação das fontes originais.

Nomenclaturas para investigar em outras cidades: Núcleos de Convivência de Idosos (São Paulo), Espaço ConViver (Curitiba), SCFV para idosos (Joinville), grupos de convivência (Volta Redonda), centros de convivência (Guarapuava). A equivalência funcional e cadastral precisa ser validada. A [Prefeitura de São José dos Campos também descreve o SCFV](https://www.sjc.sp.gov.br/carta-de-servicos/cidadaos/apoio-social-ao-cidadao/servicos-de-atendimento-a-populacao/servico-de-convivencia-e-fortalecimento-de-vinculos-scfv/) para diferentes faixas etárias.

## 4. Evidência histórica: Casas do Idoso no CadSUAS

O relatório municipal de recursos humanos, de 19/11/2020, com fonte SASCSA/CadSUAS, identificado na pesquisa anterior, apresenta as quatro Casas do Idoso na categoria Centro de Convivência (página 10):

| Unidade | Registros de pessoal em 2020 |
| --- | ---: |
| Centro | 38 |
| Norte | 25 |
| Sul | 56 |
| Leste | 38 |
| Total | 157 |

[Fonte: relatório municipal de recursos humanos (página 10)](https://siteprefeitura.sjc.sp.gov.br/transicao/SASC/ANEXO%204%20-%20Dados%20de%20Transi%C3%A7%C3%A3o%20Vigil%C3%A2ncia%20Socioassistencial_SEM%20RMA/RELAT%C3%93RIOS%20DE%20RECURSOS%20HUMANOS%20POR%20TIPO%20DE%20UNIDADE/Recursos%20Humanos%20por%20Tipo%20de%20Unidade%20V2%20%284%29.pdf#page=10).

Os números referem-se a pessoal cadastrado naquele levantamento, não a atendimentos ou capacidade. Não presumir que representam pessoas distintas, equipes atuais ou total de funcionários de todos os serviços. Os registros nacionais individuais de 2024/2025 ainda não foram extraídos e validados. A confirmação histórica foi registrada a partir da pesquisa anterior; é necessário conferir o documento original novamente durante a extração.

## 5. Inventário de dados e fontes

| Fonte | Aplicação | Situação |
| --- | --- | --- |
| IBGE Censo 2022 | População por idade, setores e densidade | Utilizado no estudo |
| IBGE Censos 2000 e 2010 | Evolução demográfica e testes retrospectivos | Obter e harmonizar |
| Fundação Seade | Projeções por idade e sexo para municípios paulistas | Verificar versão e ano-base |
| IBGE MUNIC | Existência e características de serviços municipais | 2013 confirmado; investigar edições recentes |
| CadSUAS | Cadastro e identificação de unidades e entidades | Evidência histórica local; buscar registros atuais |
| Censo SUAS | Questionários anuais de centros de convivência e CRAS | Fonte localizada; extrair bases e dicionários |
| SISC / SCFV | Gestão da oferta e usuários | Verificar acesso, granularidade e séries públicas |
| OpenStreetMap | Rede viária e equipamentos | Validar completude |
| GeoSanja | Cartografia e dados locais | Fonte complementar |
| Prefeitura | Utilização real, origem dos usuários e capacidade | Solicitar apenas o que faltar nas bases públicas |

### Links oficiais e pontos de acesso

- [IBGE — Censo 2022](https://www.ibge.gov.br/estatisticas/sociais/populacao/22827-censo-demografico-2022.html)
- [IBGE — SIDRA](https://sidra.ibge.gov.br/) e [MUNIC 2023 — tabela 9998, a investigar](https://sidra.ibge.gov.br/tabela/9998)
- [Seade — população por idade e sexo](https://dadosabertos.des.sp.gov.br/dataset/populacao-por-idade-sexo)
- [MDS — Censo SUAS](https://www.gov.br/mds/pt-br/acoes-e-programas/SUAS/gestao-do-suas/vigilancia-socioassistencial-1/censo-suas)
- [Vigilância Socioassistencial — Censo SUAS, Bases e Resultados](https://aplicacoes.mds.gov.br/snas/vigilancia/)
- [Observatório Censo SUAS 2024](https://paineis.mds.gov.br/public/extensions/observatorio-do-censo-suas-2024/index.html)
- [CadSUAS — consulta](https://aplicacoes.mds.gov.br/cadsuas)
- [CadSUAS — painel](https://paineis.mds.gov.br/public/extensions/CadSuas/CadSuas.html)
- [Censo SUAS — questionários e orientações](https://censo-suas.mds.gov.br/)
- [Manual Censo SUAS 2025 — Centros de Convivência](https://blog.mds.gov.br/redesuas/wp-content/uploads/2025/12/Censo_SUAS_2025_Convivencia_Manual.pdf)
- [MDS — Microdados (inclui pesquisa Centros de Convivência de Idosos 2011)](https://www.gov.br/mds/pt-br/orgaos/SAGICAD/dados-e-ferramentas-informacionais/microdados)
- [Monitoramento SUAS / SISC](https://redesuas.mds.gov.br/monitorasuas/)
- [OpenStreetMap](https://www.openstreetmap.org/)

A existência de uma variável no questionário não garante disponibilidade no microdado público, completude ou comparabilidade entre anos. A oferta direta nos CRAS pode não aparecer no módulo Centro de Convivência. Investigar também centros-dia, distinguindo seus objetivos e evitando confundi-los com centros de convivência ou instituições de longa permanência.

Para eventual extensão do produto a outros equipamentos: CNES (saúde), INEP (educação) e MapBiomas (uso e cobertura do solo).

## 6. Projeção da população idosa

Dois censos (2010 e 2022) permitem construir cenários iniciais, mas não assegurar uma previsão robusta por setor. Com 2000, pode-se ajustar um modelo em 2000/2010 e testar a projeção para 2022 contra o valor observado. Um único teste retrospectivo é limitado.

- Harmonizar limites censitários e códigos históricos; avaliar interpolação espacial e dados ausentes.
- Comparar tendências lineares e geométricas com métodos de coortes/componentes, considerando sobrevivência, mortalidade e migração.
- Exemplo: pessoas com 52 anos em 2022 terão aproximadamente 60 em 2030, se sobreviventes e residentes.
- Confrontar projeções municipais com Seade e referências demográficas oficiais do IBGE; verificar ano-base e incorporação do Censo 2022.
- Produzir cenários para 2030, 2035 e 2040, documentando hipóteses e incertezas; avaliar MAE, WAPE ou outras métricas adequadas, evitando divisão por zero.
- Não confundir população 60+ com público elegível, demanda potencial ou usuários efetivos.

## 7. Acessibilidade, demanda e capacidade

A sobreposição entre os buffers Norte e Centro suscita perguntas: quais bairros utilizam cada unidade? Há deslocamentos entre regiões? Existem barreiras, diferenças de atividades, filas ou capacidade ociosa? Seria melhor ampliar uma unidade, criar outra ou melhorar o transporte?

O estudo pode evoluir dos buffers para áreas de alcance pela rede viária e por tempo de caminhada/transporte, considerando condições de mobilidade de idosos e limitações dos dados.

Para estimar demanda efetiva, investigar:
- ID da unidade, tipo de serviço, endereço e coordenadas;
- capacidade, usuários distintos, atendimentos mensais e faixas etárias;
- atividades, frequência, horários e equipes;
- origem agregada dos usuários por bairro/região, listas de espera e demanda reprimida.

Distinguir usuários distintos de número de atendimentos e capacidade simultânea de capacidade anual. Exemplo exclusivamente ilustrativo: 20 mil idosos em 2030, 30 mil em 2040, adesão de 15% e capacidade de 4 mil usuários distintos por ano resultariam em demanda potencial de 3 mil (75% da capacidade) e 4,5 mil (112,5%), respectivamente. A adesão não é um dado real; precisa ser estimada, e as unidades de medida precisam ser compatíveis.

Caso dados públicos sejam insuficientes, solicitar à prefeitura somente informações agregadas necessárias. O vínculo institucional e a orientação acadêmica podem facilitar a cooperação, mas não garantem acesso. Evitar nomes, CPF, endereços residenciais individuais e divulgação de dados que permitam reidentificação; observar LGPD e requisitos éticos.

## 8. Arquitetura e validação do produto

Fluxo: bases nacionais -> ingestão e padronização -> diagnóstico espacial -> projeções -> simulação/otimização -> mapas e relatórios.

Tecnologias candidatas: Python, GeoPandas, QGIS, OSMnx, PostGIS (se necessário), Streamlit e [PySAL spopt](https://pysal.org/spopt/) para modelos de localização e cobertura. Não utilizar ML ou IA generativa sem necessidade e evidência de benefício frente a métodos convencionais.

MVP: comparar a localização de uma nova unidade sugerida apenas por densidade populacional com alternativas baseadas na cobertura por rede viária e otimização espacial. Medir cobertura incremental, desigualdade de acesso, sensibilidade aos parâmetros e restrições. Se não houver capacidade/adesão real, apresentar apenas cobertura demográfica potencial, sem alegar previsão de atendimentos.

Replicabilidade: parametrizar município, fontes, identificadores, categoria de serviço e limiares; aplicar a pelo menos outro município e documentar diferenças na cobertura e qualidade cadastral. O produto deve também avaliar a situação de municípios sem centros exclusivos, considerando outras modalidades de convivência.

## 9. Próximos passos — prioridade imediata: SUAS

- [ ] Acessar Censo SUAS, CadSUAS e Observatório; localizar arquivos nacionais de Centros de Convivência, começando pela edição 2024 e verificando 2025 e séries anteriores.
- [ ] Baixar CSV/XLSX e dicionários de dados quando disponíveis; registrar URL, ano, versão, data de obtenção, licença e identificação dos arquivos.
- [ ] Filtrar São José dos Campos (código IBGE 3549904) e localizar Centro, Norte, Sul e Leste por nome, endereço, entidade e identificador da unidade.
- [ ] Conferir os registros com as quatro unidades e coordenadas do QGIS e com o relatório histórico de 2020; investigar divergências e duplicidades.
- [ ] Inventariar campos disponíveis: faixa etária, capacidade, usuários/atendimentos, atividades, equipe, origem territorial, histórico e localização; verificar definições, valores ausentes e acesso público. Investigar também CRAS e SISC.
- [ ] Construir uma matriz de disponibilidade: informação necessária, fonte nacional, granularidade, periodicidade e lacunas. Identificar quais análises podem ser feitas sem solicitar dados diretamente à prefeitura.
- [ ] Contabilizar nacionalmente municípios e unidades que atendem idosos, distinguindo centros exclusivos, unidades multietárias e oferta em CRAS; não somar cadastros duplicados.
- [ ] Integrar dados validados ao projeto QGIS e definir a prova de conceito antes de iniciar a modelagem preditiva.
- [ ] Depois, obter censos 2000/2010, avaliar projeções, acessibilidade real e otimização; formalizar apenas as solicitações municipais indispensáveis e discutir o escopo com possível orientador.

**Critério de sucesso desta etapa:** determinar, com evidências extraídas das bases públicas, o grau de independência em relação às prefeituras e a viabilidade de reproduzir o produto em outros municípios.

**Limitação atual:** o levantamento bibliográfico e documental identificou fontes promissoras, mas a extração dos registros individuais recentes e dos indicadores de atendimento ainda é trabalho futuro. Nenhuma previsão ou recomendação de implantação foi validada.
