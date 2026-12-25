# Divergências entre promessa, descrição e execução

Para revisão de mudanças. O comportamento de R16 prevalece na descrição do cliente. A exigência original prevalece para aceitação. IDs de decisão remetem ao [índice](decisions.md). As discrepâncias abaixo não foram corrigidas no produto.

ID | Origem e contraste | Consequência para a leitura
---|---|---
X01 | brief.md 121–125, ADR-004 e ADR-039. model.py 75 não exporta peitoril, material por coordenada ou construção do guarda, decididos em scene.js 166–196. | Fonte comum de segmentos, parcial para arquitetura completa. Igualdade de JSON não prova igualdade da elevação.
X02 | design.md fala no refletor mais próximo. ADR-016 descreve R6. Em ADR-017 e mirrors.js 37–50 não há atualização da menor distância. | Podem coexistir vários elegíveis, até em Fly externo. Custo não constante. O limite de 160 é estrito.
X03 | design.md descreve tomadas sem teto. ADR-046 registra R8. ADR-047 e app.js 38–76 mantêm teto na transição de seção em Walk. | O plano próximo pode omitir a parede, sem provar travessia. Conflito potencial com brief.md 48.
X04 | O design descreve passagem dia/noite como fronteira. scene.js 735 mistura por smoothstep e harbor.js 57 combina imagens. O controle usa horas e pode saltar. | Não há demonstração de exposição interpolada nem de pós-processamento próprio para Film, brief.md 194–195.
X05 | brief.md 278–279, 310 e 316. ADR-021, ADR-022 e ADR-014. app.js 12,94–108 usa perspectiva, o corte é global e scene.js 686–703 define pontos por zona. | Axon não prova isometria ortográfica. Faltam evidências de seleção por parede e controle separado de cada acessório luminoso.
X06 | ADR-019 e brief.md 48,266. A vista é projetada. scene.js 732 e app.js 219 condicionam visibilidade ao modo e recorte. | Laterais e paralaxe fisicamente corretas não são garantidas em exploração arbitrária. Não extrapolar a avaliação específica de 8,5 para o interior.
X07 | ADR-029 e ADR-048. A remoção do indicador em app.js 211–217 aguarda o gerenciador Three. O plano usa decode independente em 123. benchmark.mjs 20–28 inclui decode, render e dois callbacks. | A prontidão medida não coincide necessariamente com o primeiro quadro utilizável. Não há prova de cache frio.
X08 | ADR-031 e ADR-023. route.mjs não importa a cena. geometry.js 15 assume móveis, sem consultar o DOM. gate1.cjs 11–17 usa vizinhos lineares sem guarda específica de coluna. | A busca isolada não equivale à cena mobiliada. Possível ligação entre bordas numa planta futura. Não observada como fuga na revisão atual.
X09 | ADR-032 e ADR-033. 108 geometrias no ensaio principal e 107 na série de retenção separada. M3 Max em vez de Pro. | Protocolos diferentes. Causa da diferença e estabilidade prolongada não demonstradas. O modo 2× tampouco foi certificado.
X10 | ADR-034, ADR-049 e REPORT.md. R9 preservada, R10 retomou R8. Study passou R15 e obteve 8,975 em R16. | Número de versão não garante ancestralidade nem herança de aprovação. Faltam commits e log integral de execução.
X11 | ADR-001 e ADR-038. As 54 extensões são duas por zona. A escala depende de objetos típicos. | Nenhuma cota para verificar 1%. Não converter as extensões em áreas nem em erro medido.
X12 | ADR-026, ADR-048. app.js 218–227 mantém o agendamento mesmo em manual e não atualiza last enquanto retorna cedo. | API de teste não reproduz a temporização de entrada normal. A retomada limita o passo, sem repor tempo perdido.
X13 | ADR-023 e architecture-current.md chamam 196.670 de posições conectadas. gate1.cjs 11–17 insere a pose inicial sem marcar seen. O primeiro vizinho livre volta a inseri-la. | [Recontagem](grid.json) mostra 196.669 posições distintas com ou sem guarda de linha no ensaio. A fila original contém 196.670 entradas. Os 27 destinos permanecem alcançáveis. O ADR original foi preservado.

## Lacunas de decisão

A divergência numérica X13 afeta a descrição de um resultado em ADR-023, sem alterar a escolha de colisão nem o alcance dos destinos. Há diferenças de granularidade. ADR-004 não basta sem 039 e ADR-029 não cobre a promessa separada do raster. Os relatos de motivação de 022 e 023 continuam inferenciais. O [índice](decisions.md) separa estado histórico, fundamento e localização de conferência para cada escolha.

Candidatos a decisões futuras, sem afirmar deliberação original, incluem um contrato único de prontidão e falha de carga (X07), a regra de fronteira da grade e um oráculo independente do predicado (X08), e a política de perda de contexto gráfico e descarte de sessão. Hoje há mecanismos parciais em 026, 029, 031 e 048. Não se encontrou estratégia explícita de restauração específica do aplicativo nem sessão descartável. Seriam necessários critérios escritos, testes de erro e evidência de transições antes de registrar essas capacidades como aceitas. Também faltam prova de ensaio comparativo com WebGPU, hardware alvo, avaliação de longo prazo e comprovação de direito público da planta.

## Registro do teste desta referência

[Primeira leitura](probe-default.json) preserva um erro do instrumento. Chamamos blocked(338,1032) sem o terceiro argumento ao alternar mobília. O padrão verdadeiro retornou três bloqueios e a asserção falhou. A [sondagem corrigida](../tools/probe.mjs) passa a condição do botão, que app.js 33 atualiza de furniture.visible. [Resultado](probe.json) verdadeiro, falso, verdadeiro. Nenhuma mudança no cliente. O teste comanda a API e confirma apenas os pontos amostrados.
