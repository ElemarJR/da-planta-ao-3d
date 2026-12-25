# Relatório final

**Status: INCOMPLETE.** O trabalho foi encerrado a pedido do cliente em 23/12/2026, com a aplicação funcionando e parte da verificação independente por fazer.

Entrada da aplicação: `dist/index.html` (abre direto no navegador, sem internet) ou `start.command` no macOS. Tamanho de `dist`: 88 MB.

## O que foi verificado

| Item | Resultado | Evidência |
|---|---|---|
| Fidelidade à planta | Maior desvio entre as cotas medidas: 0,61 % (limite 1 %) | `docs/FIDELITY_REPORT.md` |
| Gate 1, antes da produção | Reprovado na primeira auditoria, aprovado na reavaliação | `evidence/gates` |
| Acesso a pé | 31 de 31 ambientes navegáveis | `evidence/reach.txt` |
| Interações automatizadas | 58 de 59 testes. O que falhou foi o ponto de chegada em dois ambientes. O ponto foi corrigido, mas a bateria não foi repetida | `evidence/interactions.json` |
| Desempenho em Apple M3 Max, 1920 x 1080 | Fotorrealista e cinematográfico dentro dos limites. Maquete: média e p99 dentro, mas 4 quadros acima de 50 ms (máximo 98,8 ms) | `docs/PERFORMANCE_REPORT.md` |

## O que não foi verificado

- Gate 1 contra a aplicação final: iniciado e interrompido, sem laudo.
- Gate 2 (crítica visual), Gate 3 (experiência de uso) e Gate 4 (auditoria técnica): não realizados. Não há nota visual independente.
- Desempenho no Apple M3 Pro especificado: pendente, por falta da máquina.
- Crescimento de memória em passeios repetidos: não medido.

## O que não foi entregue

- Vídeos do passeio e da demonstração. O script `tools/verify/video.py` foi escrito e nunca executado.
- Galeria completa. `gallery/` tem só o modo fotorrealista, de dia, em 960 x 540, e faltam os últimos ambientes.
- Matriz de rastreabilidade de requisitos.

## Defeitos conhecidos

- Uma manta clara no sofá da sala de TV aparece recortada.
- Em dias claros, as fachadas ao sol ficam um pouco estouradas.
