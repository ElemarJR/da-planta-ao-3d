# Cinco decisões de maior consequência · parecer independente inicial

Seleção fechada antes da leitura do catálogo e da classificação do autor. Caminhos relativos a `outputs/`. A ordem é julgamento retrospectivo. Privilegiei a propagação de um erro entre subsistemas, o alcance nas prioridades de `brief.md:13–28` e a dificuldade de recuperar o resultado por outra via. Usei incidentes para distinguir dependências reais de associações plausíveis. Custo de programação não determina posição. A ordem das dependências é lógica e não presume cronologia de implementação.

## 1. Derivar a arquitetura de um traçado comum em coordenadas da planta

**Observado, evidência forte.** `model.py:4–16,76` codifica trechos e exporta JSON lido por `app.js:6`, `scene.js:10` e `geometry.js:1–6`. A revisão `architecture-current.md`, seção Full regression, confirma igualdade do modelo carregado, 54 extensões recalculáveis e 27 destinos. A escala de 45 px/m permanece inferida. Faltam cotas para verificar 1%. Ver também `brief.md:121–125,429–446`.

**Julgamento.** Primeiro pela fidelidade. Uma parede errada pode aparecer de forma consistente nas três apresentações, no mapa e na circulação. A representação simples viabiliza comparações com a imagem e concentra manutenção, mas exige interpretação manual e conversões coerentes para importar outra planta. Atributos de mobiliário e seus obstáculos ainda exigem trabalho adicional. Sem medição isolada de FPS, carga ou tamanho atribuível ao formato.

**Hipótese.** Modelos editados por estilo permitiriam ajustes visuais locais, exigindo comprovar a cada alteração que os vãos ainda coincidem.

## 2. Submeter a mesma aplicação a verificações complementares de arquitetura, uso, imagem e desempenho

**Observado, evidência forte para os testes, limitada para a independência histórica dos executores.** `brief.md:543–584`, `cycle.sh:1–14`, `architecture3.md` e `architecture4.md`. Os 27 destinos conectados coexistiram com um box inacessível em Sage. Na R16 inicial, dados de conexão coexistiram com cinco imagens sem apartamento. Ver `gate1-initial/architecture.md`, `architecture-current.md` e `ux-current.md`. Na recompilação, a arquitetura e a navegação receberam aprovação, a imagem ficou aquém do corte e a confirmação técnica no M3 Pro continuou pendente.

**Julgamento.** Segundo porque as provas complementares alcançaram as quatro prioridades superiores e expuseram falhas que sobreviveriam a um único teste. O ciclo torna viável repetir sondagens de boxes e capturas após mudanças no shader. Manter scripts, versões e associação ao HTML aumenta a complexidade. Processos concorrentes limitam a interpretação do ritmo de quadros (`technical-current.md:44,94–96`). A verificação offline também cobre distribuição. Não há ganho demonstrado em tempo de carga pelo processo.

**Hipótese.** Uma aprovação limitada ao grafo de acesso poderia liberar uma versão invisível. Separar a máquina de benchmark reduziria uma fonte de interferência, sem garantir melhor resultado.

## 3. Executar a cena em Three.js sobre WebGL 2

**Observado, evidência forte da implementação e do ambiente, limitada para comparações.** `brief.md:37,78–89,367–383`, `app.js:9`, `scene.js:8,41,706`, `technical-current.md:3–7,94–96` e `benchmark-release.json`, compilação 5a7dc309. HTML local de 19.782.278 bytes. No M3 Max headless, as médias de intervalo foram 16,689 ms em Residence e 16,666 ms nos demais estilos. O p99 foi 16,8 ms nos três. Isso mede agendamento. O M3 Pro e a apresentação física permanecem em aberto.

**Julgamento.** Terceiro pelo alcance na viabilidade de distribuir o visualizador e renderizar vistas interativas. Mesclagem de geometria e modificações de shaders dependem das interfaces da biblioteca. O erro GLSL da R16 inicial mostra o risco de uma falha comum a toda a apresentação. O traçado sobrevive à troca do motor, enquanto materiais, câmeras e instrumentação precisam de revisão. O tamanho total não isola custo da biblioteca nem indica duração de carga.

**Hipótese.** Migrar para WebGPU, preferência do pedido, exigiria rever extensões de materiais e medições. Não há comparação que demonstre vantagem visual ou de tempo.

## 4. Aplicar os três tratamentos visuais à mesma cena por mudanças de materiais e estado

**Observado, evidência forte quanto ao mecanismo, avaliações visuais amostrais.** `scene.js:717–727` altera mapas, cores e rugosidade. `technical-current.md:56` documenta a paisagem suprimida em Study. `ux-current.md` confirma a sala nos três tratamentos. Em `visual-current.md:3–17`, Residence, Film e Study obtêm 7,925, 8,125 e 8,975. A aprovação isolada anterior de Study (`history/r15/visual-current.md`) não vale para a R16.

**Julgamento.** Quarto pelo impacto direto na segunda prioridade. Compartilhar volumes favorece fidelidade e comparação durante a navegação. Troca de estilo, atualização de materiais e aquecimento das variantes exigem coordenar estados. É viável reaproveitar o mobiliário, mas uma nova direção estética precisa conviver com o mesmo conjunto de objetos. Os tempos do item 3 incluem a aplicação toda. Não isolam a economia de memória, distribuição ou FPS dessa escolha.

**Hipótese.** Cenas de apresentação separadas sobre o mesmo modelo canônico permitiriam especializar cada estilo ao custo de sincronizar câmera e interações entre cenas.

## 5. Resolver a caminhada em planta com círculo contra retângulos dependentes do estado

**Observado, evidência forte.** `brief.md:249,323`, `geometry.js:6–20` e `app.js:187–193` sustentam o raio de oito unidades, o movimento por eixo e a exceção de voo. Em `history/r7/ux-current.md` a varanda permitia atravessar móveis. Em `architecture-current.md` e `ux-current.md` da R16 há 206 obstáculos na configuração mobiliada, sondagens das poltronas e passagem estreita no closet.

**Julgamento.** Quinto porque condiciona fortemente a terceira prioridade e a credibilidade espacial, com alcance menor na imagem estática. O teste simples viabiliza sondagens em grade e exige coordenar portas, visibilidade e obstáculos. Cada novo móvel pode divergir da forma visual. A manutenção inclui verificar folgas e acesso sem alterar paredes. Não identifiquei medição isolada do custo por quadro ou efeito material na distribuição.

**Hipótese.** Colisores orientados poderiam recuperar folgas junto a móveis oblíquos. Também mudariam os resultados da grade e exigiriam repetir as regressões de portas e circulação.

## Limite da seleção

A iluminação e a paisagem têm grande peso visual. Dei precedência ao tratamento comum que governa o que cada estilo exibe e à circulação, onde há bloqueios ou atravessamentos reproduzidos. O empacotamento local isoladamente afeta sobretudo as últimas prioridades. Nenhum contrafactual acima é apresentado como opção historicamente ensaiada.
