# 08 · Produção, revisão e publicação

Para quem reconstrói o projeto. A figura organiza dependências lógicas. Nem todos os passos pertencem a um único comando ou a uma única execução.

![Da planta entregue ao pacote e ao diagnóstico de uma revisão](diagrams/F10.svg)

[F10 · Fonte e interpretação](diagrams/README.md)

## Transformações e pontos de controle

Etapa | Entrada, processamento e saída | Como verificar e quando parar
---|---|---
Interpretação • [ADR-001](evidence/decisions.md#adr-001) | Inspeção da imagem e autoria explícita de runs, poses e hipóteses em [model.py](../../model.py) e [assumptions.md](../../assumptions.md). Requer julgamento, sem reconhecimento automático recuperado. | Distinguir paredes de guardas e portas inferidas. Sem cota, não calcular erro absoluto.
Base de baixa fidelidade • [ADR-005](evidence/decisions.md#adr-005) | Python e Pillow escrevem JSON, projection.png, overlay.png e section450.png. [sections.py](../../sections.py) acrescenta cortes. [verify.py](../../verify.py) infla obstáculos numa máscara e inunda de (225,700). | Confrontar com a imagem e revisar acessos. A primeira hipótese de 25 zonas foi rejeitada. Não há evidência de utilitário C++ necessário. A etapa foi atendida por projeções e scripts.
Direção • [ADR-040](evidence/decisions.md#adr-040) | [Conceito](../../design.md) de madeira na ala íntima, mineral nas áreas sociais e metais recorrentes orienta famílias de cama, assento e marcenaria. | Rever identidade em vistas próximas. Texto de intenção não prova acabamento. Alguns detalhes do design ficaram desatualizados.
Ativos • [ADR-010](evidence/decisions.md#adr-010), [ADR-019](evidence/decisions.md#adr-019) | [Script histórico](../../assets.md) obtém mapas de 1K. O [registro](../../assets.md) distingue nove mapas de superfície, quatro JPEGs urbanos e duas torres PNG. A planta entra separadamente. | Conferir nomes e licença. O fetch histórico não reconstitui exatamente a seleção final. Não há receita recuperada para reproduzir as imagens de IA pixel a pixel.
Geometria e materiais • [ADR-007](evidence/decisions.md#adr-007) | Autoria JS define famílias. [add](../../scene.js#L143-L161) desindexa quando necessário, aplica transformações, projeta UV, atribui cor e agrupa. O gerador pseudoaleatório inicia em 284. | As malhas são geradas ao abrir, não exportadas previamente por CAD. Coordenadas inválidas em position podem disparar erro. Ordem de geração muda a sequência pseudoaleatória.
Integração • [ADR-030](evidence/decisions.md#adr-030) | [build.mjs](../../build.mjs) lê todos os arquivos de materials, injeta ASSETS, planta e bundle no shell. O HTML passa a representar uma versão fechada de dados e código. | Comparar digest, decodificação e funcionamento real. Um novo arquivo na pasta entra no mapa de entrada mesmo que não seja desejado. O build não executa a GPU.
Revisão • [ADR-031](evidence/decisions.md#adr-031), [ADR-034](evidence/decisions.md#adr-034) | [cycle.sh](../../cycle.sh) recompila, inicia medição em segundo plano, coordena testes, imagens e vídeos e espera processos. A emissão dos pareceres exige avaliação adicional. | Guardar falhas. Gravar em cópia separada, pois vários nomes são fixos. Para diagnosticar cadência, isolar a medição de trabalhos concorrentes.
Publicação • [ADR-049](evidence/decisions.md#adr-049) | [Script de trabalho](../../../work/publish.sh) usa rsync, cópias e ZIP. [verify-release.py](../../verify-release.py) confronta identificadores quando presentes, conteúdo do arquivo, links, imagens e vídeos. | Depende de caminhos de trabalho históricos. Não executar esse script para abrir a entrega. Restaurar uma versão específica exige comprovação de origem.

## Três formas de observar um mesmo HTML

1. **Conectividade.** [gate1.cjs](../../gate1.cjs) começa em Salon, compara JSON serializado, testa poses e sondas, escreve resultados e cinco vistas. A busca de route.mjs usa outra origem e a geometria importada sem scene. Uma área de destino conectada não implica passagem até o chuveiro. As teclas do [ensaio de UX](../../ux.cjs) cobrem outra parte do problema.
2. **Amostra dirigida.** [capture.mjs](../../capture.mjs) controla a API. No caminho normal pede 2560 × 1440 e percorre três estilos, três composições e 27 zonas, mais maquetes. Há reenquadramentos e alguns ângulos muito próximos. No filme são 1.800 quadros em Film, com shot parametrizada para 60 s. [film.sh](../../film.sh) codifica H.264 a 30 fps com VideoToolbox. [demo.mjs](../../demo.mjs) usa screencast CDP e envia o último quadro disponível a cada intervalo. Um quadro repetido no vídeo não mede diretamente um intervalo do cliente.
3. **Inspeção editorial.** [videos.sh](../../videos.sh) usa ffprobe, folhas de contato e detecção de preto. [reproduce.sh](../../reproduce.sh) cobre galeria, amostras extras e filme, sem refazer a missão inteira. [gallery.py](../../gallery.py) publica vistas e [compare.py](../../compare.py) relaciona revisões, incluindo tabela de desempenho. [cidade-package.py](../../cidade-package.py) confere digest e posições antes do pacote da cidade. Verificadores [de galeria](../../verify-gallery.mjs), [comparação](../../verify-compare.mjs) e [cidade](../../verify-city.mjs) exercitam entregáveis secundários. A montagem editorial de 12 minutos posterior não é componente do runtime.

## O que significa repetir

Com as mesmas entradas, a geração das tuplas é determinística. Cortes com fontes diferentes podem variar em texto. O rebuild descrito na [auditoria](../../technical-current.md) foi idêntico em bytes num ambiente específico. Isso não prova portabilidade entre versões do bundler. Temporização, avaliação visual, autoria dos ambientes, escolhas de ângulo e geração de imagens não são determinísticas no mesmo sentido. O [histórico](../../REPORT.md) preserva baseline e R4–R15. R10 partiu de R8. A raiz representa R16 corrigida. Sem Git, use os hashes e mantenha medições e capturas com a versão. [Comandos seguros](09-deployment-view.md).

[Guia](README.md) · [Provas](evidence/inventory.md) · [Próximo capítulo](09-deployment-view.md)
