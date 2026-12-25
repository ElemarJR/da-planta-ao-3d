# Forma 04 · Referência da arquitetura de software

Para quem precisa compreender, auditar ou modificar a revisão R16 corrigida. Uma imagem interpretada na produção dá origem a um modelo comum e a uma página 3D que abre sem rede. A documentação acompanha o caminho da informação até o visitante e volta pelas evidências de verificação.

[Referência HTML](reference.html) · [Edição PDF](reference.pdf) · [50 decisões existentes](../../ADRs/) · [Índice de decisões](evidence/decisions.md) · [Relatório final](final-mission-report.md) · [Auditorias](evidence/verification.md)

## Comece pela sua pergunta

Leitor | Percurso recomendado
---|---
Liderança | [01 Visão geral](01-architecture-overview.md) → [11 Qualidade](11-quality-attributes.md) → [15 Avaliação](15-architecture-assessment.md)
Arquitetura | [02 Contexto](02-system-context.md) → [03 Prioridades](03-architectural-drivers.md) → [04 Estratégia](04-solution-strategy.md) → [12 Decisões](12-architectural-decisions.md)
Desenvolvimento | [05 Componentes](05-building-blocks.md) → [07 Dados](07-data-and-domain-model.md) → [06 Execução](06-runtime-view.md) → [08 Produção](08-production-pipeline.md)
Diagnóstico | [09 Implantação](09-deployment-view.md) → [06 Ciclo do quadro](06-runtime-view.md) → [10 Contratos](10-crosscutting-concepts.md) → [11 Medição](11-quality-attributes.md)
Evolução | [13 Riscos](13-risks-and-technical-debt.md) → [14 Mudanças](14-evolution-guide.md) → [12 Dependências](12-architectural-decisions.md) → [16 Glossário](16-glossary.md)

## Como conferir

O [pedido do produto](../../brief.md) é a autoridade dos critérios. O HTML corrigido e o código correspondente governam a descrição da implementação. Os testes registram observações limitadas ao cenário exercitado. Pareceres visuais são julgamentos. As explicações de causalidade não demonstrada, recomendações e custos de mudança são interpretações retrospectivas. A coleção ADRs foi mantida no lugar original. Há outra pasta ADR com material da auditoria anterior.

Use a [matriz de afirmações](evidence/claims.md) para navegar entre exemplos, componentes, cenários e riscos. O [inventário](evidence/inventory.md), a [matriz CSV](evidence/trace.csv), o [registro de divergências](evidence/discrepancies.md) e o [guia de figuras](diagrams/README.md) delimitam provas e exceções. Os caminhos relativos supõem a árvore de projeto existente. Os intervalos de linha são inclusivos. No HTML e no PDF a narrativa e as figuras são legíveis sem abrir os arquivos técnicos.

## Como manter

Edite primeiro os capítulos Markdown e as fontes JSON das figuras. Siga o [procedimento de reprodução](tools/README.md). Reavalie exemplos numéricos e links de linha quando mudar um consumidor do modelo. Vincule decisões novas à matriz e valide o hash antes de associar resultados antigos à nova versão. Guarde o primeiro achado e o reteste. A referência não pressupõe acesso à conversa original. Sem histórico Git e sem máquina alvo, a genealogia completa e o desempenho oficial continuam sem confirmação.


