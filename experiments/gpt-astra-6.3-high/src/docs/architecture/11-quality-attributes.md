# 11 · Qualidade exigida e qualidade observada

Para quem decide sobre aceitação. Cada linha começa pela origem do estímulo, ação e ambiente. A segunda coluna identifica o artefato e a resposta esperada. A terceira indica medida, situação e alcance. As metas numéricas são do [brief](../../brief.md#L367-L387) e dos [quatro gates do produto](../../brief.md#L601-L853), não da documentação.

## Cenários de qualidade

Estímulo | Mecanismo e resposta | Verificação e limite
---|---|---
Q1 · Auditor compara a planta, depois tenta chegar ao box em Chrome offline | B1, B2, B6 e B12 devem preservar distribuição e acesso. Exige desvio até 1% para dimensões explícitas. [ADR-004](../../ADRs/ADR-004-gerar-um-contrato-json-ortogonal-em-python.md) e [ADR-031](../../ADRs/ADR-031-testar-o-modelo-implantado-com-busca-sondas-e-comandos-reais.md). | [Aprovado na resolução da imagem](../../architecture-current.md). 54 extensões internamente consistentes, zero cotas aplicáveis. 206 obstáculos. A fila registra 196.670 entradas, mas há [196.669 posições distintas](evidence/grid.json) porque a origem aparece duas vezes. Alcance de 27 destinos e seis boxes não mede conforto.
Q2 · Crítico inspeciona cada estilo em ambientes claros, escuros e em movimento | B7–B11 devem preservar a forma e distinguir materiais, luz e composição. [ADR-011](../../ADRs/ADR-011-estender-materiais-fisicos-por-substituicoes-em-glsl.md) e [ADR-020](../../ADRs/ADR-020-aplicar-residence-film-e-study-a-mesma-cena.md). | [Reprovado](../../visual-current.md). Exige 9 por estilo, cada critério ≥8, sem recinto substancialmente deficiente ou defeito acima de menor. Residence 7,925, Film 8,125, Study 8,975. Materiais 7,5 nos dois primeiros. Luz de Residence 7,5.
Q3 · Visitante troca de estilo e fecha uma folha durante Walk | B5 e B6 preservam câmera e sincronizam colisão. Todos os controles e destinos devem funcionar sem bloqueio indevido. [ADR-022](../../ADRs/ADR-022-compartilhar-camera-em-orbita-caminhada-e-voo.md) e [ADR-024](../../ADRs/ADR-024-animar-folhas-e-tecidos-por-escala-e-sincronizar-o-bloqueio-da-porta.md). | [Aprovação desktop](../../ux-current.md) em nove combinações, 14 vãos e 27 seleções. [T2](../../technical-current.md) verificou 13 sondas elegíveis de pivô. Trackpad simulado, sem validação física. Controle por acessório continua incerto.
Q4 · Roteiro aciona dez operações em 60 s por estilo após aquecimento | B5, B8–B10 e B12. Em 1920 × 1080 ou mais, média ≤16,7 ms, p99 ≤25 ms, nenhum intervalo estável >50 ms. [ADR-032](../../ADRs/ADR-032-medir-percursos-de-60-s-por-estilo-com-relogios-separados.md). | [Limites numéricos atendidos no Max](../../performance-release.md). Ver tabela abaixo. Confirmação no Pro e apresentação física pendentes.
Q5 · Apresentador extrai a distribuição e abre sem rede | B4 deve incluir tudo e reproduzir o arquivo. [ADR-030](../../ADRs/ADR-030-incorporar-codigo-e-recursos-em-html-unico-com-esbuild.md). | [Auditoria de build](../../technical-current.md) reproduziu os bytes e viu só o HTML. A [sondagem local](evidence/probe.json) corrobora abertura sem requisições externas. Compatibilidade ampla não demonstrada.
Q6 · Pessoa abre e entra em Walk pela primeira vez | B5 e B8 aquecem variantes. Reduzir primeira pausa sem ocultar custo de início. [ADR-029](../../ADRs/ADR-029-aguardar-recursos-gerenciados-e-aquecer-poses-antes-de-liberar-a-cena.md). | [T3](../../technical-current.md) usa ≤50 ms como reteste específico. R4 tinha 216,7–233,4 ms. R16 registrou 36 intervalos de 16,5–16,8 ms. Uma partida instrumentada mediu load 8.389,2 ms e prontidão 8.454,1 ms. Sem limiar de partida no pedido.
Q7 · Desenvolvedor altera traçado ou shader e recompila | B1, B4, B7 e B12 devem produzir saídas rastreáveis e permitir detectar regressão. [ADR-031](../../ADRs/ADR-031-testar-o-modelo-implantado-com-busca-sondas-e-comandos-reais.md) e [ADR-034](../../ADRs/ADR-034-submeter-revisoes-a-quatro-avaliacoes-sem-herdar-aprovacao.md). | [R16 inicial](../../gate1-initial/architecture.md) falhou apesar da busca bem-sucedida. [Correção](../../technical-current.md) registrou 30 ligações válidas na sondagem. Não há métrica original de esforço de manutenção. Inspecionar diffs e repetir todos os gates.
Q8 · Testador repete mudanças durante sessão prolongada | B8 e B12 reutilizam recursos e observam heap e contadores. A missão veda crescimento progressivo indicativo de vazamento. [ADR-033](../../ADRs/ADR-033-acompanhar-retencao-apos-coleta-e-contar-recursos-em-rotas-repetidas.md). | [Dez passagens de 243 quadros](../../retention.json). Heap após coleta de 6.593.300 a 7.054.016 bytes, contagens estáveis. Resultado limitado, sem prova de ausência de vazamento ou consumo completo de VRAM.
Q9 · Responsável prepara entrega externa | B3 e B4 devem conservar proveniência e dependências locais. [ADR-036](../../ADRs/ADR-036-registrar-origens-e-distribuir-o-aviso-do-three-junto-ao-pacote.md). | [Aviso MIT](../../THREE-LICENSE) e [origens](../../assets.md) disponíveis. Permissão pública para a planta não estabelecida. Não há objetivo quantitativo de segurança nem teste de integridade contra adulteração.

## Como ler a medição

![Percurso instrumentado e relógios distintos](diagrams/F16.svg)

[F16 · Fonte e interpretação](diagrams/README.md)

A [implementação](../../benchmark.mjs#L36-L92) aquece por 6 s acelerados, mede 60 s e repete por 6 s acelerados, em cada tratamento. Uma porta, uma fonte, uma cortina e uma persiana recebem duas ações cada. A hora muda em 31 e 53 segundos. A câmera usa o percurso de produção em outra duração. A sequência é determinada, a agenda real depende dos callbacks. Os eventos podem estar fora do enquadramento.

Estilo | Intervalos | Média rAF | Mediana | p95 | p99 | Máximo | FPS
---|---:|---:|---:|---:|---:|---:|---:
Residence | 3.596 | 16,689 | 16,7 | 16,8 | 16,8 | 33,4 | 59,919
Film | 3.601 | 16,666 | 16,7 | 16,7 | 16,8 | 16,8 | 60,002
Study | 3.601 | 16,666 | 16,7 | 16,8 | 16,8 | 16,8 | 60,002

Intervalos em ms. Perfil padrão 1× com antialiasing, sombras, oclusão e interface. [Séries brutas](../../benchmark-release.json) e [recálculo](../../timing-audit.json). rAF é a diferença entre carimbos do navegador, não a apresentação do monitor. wall é o intervalo entre chegadas dos callbacks. A CPU mede o trecho JS de submissão. A consulta WebGL de tempo decorrido mede trabalho GPU quando válida. Há sobreposição e relógios distintos. Não some essas colunas.

Em Residence, CPU média 0,856 ms, GPU média 4,683 ms e pico wall de 30,2 ms. Cinco intervalos rAF de 33,2–33,4 ms se agruparam após a volta ao dia. A causa permanece aberta. Nenhuma compilação ou ligação foi submetida nas janelas principais segundo [o auditor](../../technical-current.md). Comparar um perfil 2× exigiria medir quatro vezes os pixels, não extrapolar o resultado padrão.

**Decisão de aceitação.** A visualização sacrificou tamanho e parte da prontidão para manter recursos. Isso é compatível com a ordem do pedido, mas não elimina as duas pendências de produto. Uma mudança que alcance 9 em um único estilo precisa repetir as outras avaliações. [R15](../../history/r15/visual-current.md) e R16 mostram por quê.

[Guia](README.md) · [Provas](evidence/inventory.md) · [Próximo capítulo](12-architectural-decisions.md)
