# Retrospectiva • onde a arquitetura ajudou e onde limitou o resultado

## O que preservar

O projeto preservou uma relação verificável entre desenho, cena e visita. O exemplo mais útil está em [architecture3.md](../architecture3.md). A busca chegava às 27 poses, enquanto a sonda de Sage em (76,405) continuava inacessível. A [reavaliação](../architecture4.md) confirmou passagem depois que o vidro mudou de lado. Esse caso justifica manter **duas escalas de validação** com 005 e 031, verificando a conexão entre ambientes e o acesso aos equipamentos dentro deles. O alcance medido depende do raio adotado em 023.

Também manteria 020 e 030. A [revisão de UX](../ux-current.md) verificou a câmera nas nove combinações. A [auditoria técnica](../technical-current.md) reproduziu o HTML e verificou o carregamento em disco. Isso resolve problemas de comparação e entrega com evidências específicas. Não há teste comparativo para declarar o motor mais rápido ou o pacote menor do que alternativas.

## O que reconsiderar

**A verticalidade e a unidade de edição.** O modelo 004 representa bem os segmentos em planta. Já [scene.js 162–209](../scene.js#L162-L209) decide, entre outras coisas, se um trecho é guarda e qual será o peitoril. O mapa, por si, não recupera essas regras. O retângulo 038 serve bem a um salto direto, mas a ordem das zonas também participa do roteiro e da iluminação. Para outra planta, começaria com IDs estáveis, transformações explícitas e campos opcionais para altura e procedência. Esse custo só se justifica se houver reuso ou exigência de métricas melhores.

**Luz e acabamento.** A [planilha de notas](../visual-current.md) registra 7,5 em luz de Residence e nos materiais de Residence e Film. A trama nos tecidos convenceu mais que a passagem da luz pelo vidro. Aumentar a resolução via 028 amplia a amostragem, sem evidência de que corrija o modelo óptico de 011. Compararia pares controlados por material, mantendo ângulo, hora, hardware e avaliação cega. Exigiria também aproximação à mesa e deslocamento lateral. A cidade obteve 8,5 em separado. Não há base para atribuir a variação de nota de cada estilo ao panorama.

**Interação e inspeção.** O controle de luz por zona em 014 pode deixar várias fontes decorativas sob um interruptor. A casca de 021 tem seleção global. Em 047 o recorte revela algo que o visitante não vê da mesma posição em Walk. A diferença é útil em inspeção, mas pode contrariar a exigência de exploração livre se uma tomada for usada como prova de navegação. Identificaria o que é seção em todo material de avaliação e exigiria uma pose livre vizinha para comparação.

## O que reverter

Reverteria a codificação duplicada de posições de luz e sombras em 014 e 042 e a dependência de índices em 038. Há uma alternativa de migração gradual. Gerar primeiro os mesmos valores a partir de entidades nomeadas, comparar as imagens e só então mover as fontes. Para novas versões, substituiria as cópias como única trilha recuperável de 049 por versões com identidade de origem, diferenças e critérios de publicação. Manteria os instantâneos existentes.

As estratégias 002, 016, 037 e 044 não devem voltar sem teste específico. Respectivamente, perderam aberturas, alternaram reflexos, deixaram uma pausa inicial e bloquearam o lado errado. Em 050 a coincidência de manchas com a política do teto não prova a causa de todas as manchas. Em 009, 018, 043 e 046 a substituição não demonstra inferioridade universal. O objetivo de uma vista superior de inspeção é diferente do objetivo de uma tomada promocional.

## O que a sequência de incidentes ensina

1. **Testar o resultado visível antes de confiar nas métricas.** O [primeiro R16](../gate1-initial/architecture.md) preservou conectividade enquanto o shader falhou. A correção de 011 foi verificada em novo artefato. Um teste futuro deve falhar em programa inválido ou ausência da silhueta esperada antes de registrar desempenho.
2. **Separar latência inicial, troca e regime.** O registro [R4 T3](../history/r4/technical-current.md) explica por que o ensaio aquecido sozinho perde a primeira pausa. O [resultado atual](../performance-release.md) atende aos limites numéricos no Max, com variação em Residence. O roteiro usa relógios diferentes. O [script](../cycle.sh) permite concorrência, sem provar que ela explique o agrupamento. Repetir no Pro com carga controlada e guardar também a série de chegada dos callbacks.
3. **Conservar a condição que falhou.** O ajuste de uma palavra em GLSL recuperou a cena. A pequena extensão do reparo diz pouco sobre a importância da fronteira entre código e shader. Guardar fonte, hash, falha mínima e resultado do novo teste reduz a dependência de memória posterior.
4. **Registrar decisões enquanto ainda há alternativas reais.** Uma próxima execução autônoma deve guardar a pergunta, opções realmente testadas, observações e motivo de abandono no mesmo ponto da revisão. Em 006, a sondagem é mais informativa que um argumento genérico de portabilidade. Na maioria dos outros casos a intenção específica não ficou recuperável.
