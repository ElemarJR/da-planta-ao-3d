# MISSION

Produce a comprehensive, accurate, evidence-based catalog of Architecture Decision Records (ADRs) for the apartment visualization project developed during the execution of the original mission.

The purpose is to understand, audit, and compare the significant architectural decisions made during autonomous execution.

The catalog must explain not only what was implemented, but also why significant architectural choices were made, which alternatives were considered, what trade-offs were accepted, and what consequences resulted from those decisions.

The objective is not to defend the resulting architecture or demonstrate that every decision was correct.

The objective is to make the architecture understandable, auditable, and comparable.

# PRIORITIES

In this order, whenever objectives conflict:

1. Factual accuracy and evidential integrity.
2. Coverage of architecturally significant decisions.
3. Traceability to implementation and execution evidence.
4. Explicitness of rationale, trade-offs, and consequences.
5. Architectural coherence.
6. Clarity and readability.
7. Conciseness.

Never sacrifice factual accuracy to produce a more complete or convincing architectural narrative.

An explicitly documented uncertainty is preferable to an unsupported explanation.

# CONSTRAINTS

- Document architectural decisions actually made or evidenced by the project.
- Do not invent decisions, alternatives, experiments, measurements, or historical events.
- Do not retroactively present implicit implementation choices as deliberate architectural evaluations.
- Do not assume that the existence of an implementation choice proves that alternatives were considered.
- Do not assume that a plausible rationale was the actual motivation behind a decision.
- Distinguish contemporaneously documented decisions from retrospectively reconstructed decisions.
- Distinguish actual alternatives considered during execution from alternatives identified retrospectively.
- Distinguish measured consequences from expected or hypothetical consequences.
- Clearly identify decisions whose original rationale cannot be established.
- Preserve unsuccessful, rejected, and superseded architectural decisions when supported by available evidence.
- Explicitly identify decisions that conflict with the original mission requirements or priorities.
- Do not conceal technical debt, architectural weaknesses, implementation compromises, or environmental limitations.
- Do not modify the original project implementation as part of this mission.
- Do not modify the acceptance criteria to accommodate documentation shortcomings.
- Do not fabricate independent evaluations if independent subagents cannot actually be instantiated.
- Do not treat missing evidence as evidence of correctness.
- Do not request intermediate human approvals.
- Escalate only when a genuine blocker prevents meaningful progress.

Correct the documentation to reflect reality, not reality to reflect the documentation.

# CONTEXT

This mission concerns the apartment visualization project previously developed in response to the original mission specification.

The original project involved interpreting an architectural floor plan and producing a sophisticated, interactive, browser-based three-dimensional apartment experience.

The original mission established the following priorities:

1. Architectural fidelity.
2. Aesthetic and visual quality.
3. Navigation and interaction quality.
4. Rendering performance and frame pacing stability.
5. Ease of execution and distribution.
6. Loading time and total application size.

Use the original mission specification as the authoritative source for requirements, constraints, priorities, and acceptance criteria.

Inspect all available project evidence, including:

- Original mission specification.
- Source code.
- Project structure.
- Configuration files.
- Dependency manifests.
- Build scripts.
- Version control history.
- Available execution records.
- Tool invocation records, when available.
- Intermediate implementations.
- Architectural models.
- Generated assets.
- Auxiliary tools.
- Experiments and prototypes.
- Rendered images.
- Test suites.
- Test results.
- Performance benchmarks.
- Independent verification reports.
- Final application.
- Existing documentation.

Do not assume that all these sources are available.

Establish an evidence inventory before producing the ADR catalog.

Document unavailable evidence and its implications for the reliability of the architectural record.

This mission is retrospective. Some architectural choices may be observable in the implementation even when their original rationale was never documented.

Treat this limitation explicitly.

# REQUIREMENTS

## 1. Architectural decision discovery

Identify all architecturally significant decisions evidenced by the project.

A decision is architecturally significant when it materially affects one or more of the following:

- Fundamental system structure.
- Architectural boundaries and responsibilities.
- Technology selection.
- Data representation.
- Quality attributes.
- System-wide behavior.
- Architectural constraints.
- Development and production processes.
- Deployment and distribution.
- Maintainability and future evolution.
- Operational characteristics.
- Technical risks.
- Cost or complexity of future changes.
- Reversibility of significant implementation choices.

Do not produce an ADR for every class, function, library invocation, or trivial implementation detail.

Conversely, do not omit significant architectural choices merely because they were implicit or undocumented.

Consider decisions related to:

- Floor plan interpretation.
- Architectural geometry.
- Canonical data representations.
- Coordinate systems and dimensional precision.
- Treatment of missing or ambiguous information.
- Intermediate modeling strategies.
- Auxiliary tool development.
- Programming languages.
- Rendering technologies.
- Libraries and frameworks.
- Application architecture.
- Geometry generation.
- Asset acquisition and generation.
- Material and texture representation.
- Lighting and rendering strategies.
- Visualization modes.
- Camera and navigation systems.
- Collision detection.
- Interaction state management.
- User interface architecture.
- Performance optimization.
- Resource and memory management.
- Adaptive rendering quality.
- Testing and verification.
- Independent evaluation.
- Build and distribution.
- Environmental limitations.

These categories are discovery aids, not a predetermined ADR inventory.

Do not assume that a decision exists merely because a category is listed.

Discover additional architectural decisions when supported by evidence.

## 2. ADR structure

Produce an individual Markdown document for each architecturally significant decision.

Every ADR must contain the following fields.

### Identifier and title

Assign a stable, unique identifier and a concise title describing the architectural decision.

The title must communicate the decision itself, rather than merely identify a technical subject.

### Status

Classify the decision as:

- Proposed.
- Accepted.
- Rejected.
- Superseded.
- Deprecated.

Where applicable, identify the ADR that superseded the decision.

### Architectural significance

Explain why the decision deserves an ADR.

Identify its architectural scope, affected components, quality attributes, and potential impact on future evolution.

### Context

Describe the problem, circumstances, constraints, and architectural forces that motivated the decision.

Distinguish documented historical context from retrospectively inferred context.

### Decision drivers

Identify the requirements, priorities, constraints, and quality attributes relevant to the decision.

Reference the original mission specification wherever applicable.

Explain how conflicting decision drivers were addressed.

### Alternatives considered

Document alternatives actually considered during execution.

For each alternative, identify:

- Description.
- Expected advantages.
- Expected disadvantages.
- Relevant constraints.
- Available supporting evidence.
- Reason for rejection or selection, when established.

If no evidence establishes that alternatives were considered, state this explicitly.

Do not invent alternatives to make the decision appear more deliberate.

### Retrospective alternatives

Separately identify relevant alternatives that were not demonstrably considered during the original execution but deserve consideration in retrospect.

Clearly label these as retrospective analysis.

Do not mix retrospective alternatives with historically documented alternatives.

### Decision

Describe the architectural choice actually made.

Explain its scope and how it materialized in the project.

Reference the relevant implementation artifacts.

### Rationale

Explain why the selected approach was preferred, to the extent that the available evidence permits.

Classify the rationale as:

- Contemporaneously documented.
- Corroborated by execution evidence.
- Retrospectively inferred.
- Unknown.

Do not present retrospective interpretations as established historical motivations.

### Trade-offs

Identify what was gained and what was sacrificed.

Consider trade-offs involving:

- Architectural fidelity.
- Visual quality.
- Usability.
- Performance.
- Implementation complexity.
- Development time.
- Maintainability.
- Portability.
- Distribution.
- Technical risk.

Identify which original mission priorities were favored or compromised.

### Consequences

Document:

- Positive consequences.
- Negative consequences.
- Unintended consequences.
- Remaining uncertainties.
- Technical debt.
- Architectural risks.

Distinguish observed consequences from expected or hypothetical consequences.

Do not claim causal relationships that cannot be established from the available evidence.

### Evidence

Provide precise references to the artifacts supporting the ADR.

Where available, include:

- File paths.
- Source code locations.
- Configuration entries.
- Commit identifiers.
- Execution records.
- Experiment results.
- Test results.
- Benchmark results.
- Generated artifacts.
- Independent evaluation findings.

Each significant factual claim must be traceable to evidence or explicitly qualified.

### Validation

Explain how the effectiveness of the decision was evaluated.

Identify:

- Relevant acceptance criteria.
- Verification methods.
- Tests performed.
- Measurements obtained.
- Independent evaluations.
- Observed results.
- Unverified assumptions.

If the decision was never explicitly validated, state this.

### Reversibility

Assess the difficulty and consequences of reversing the decision.

Classify reversibility as:

- Easy.
- Moderate.
- Difficult.
- Effectively irreversible within the current architecture.

Explain:

- Components affected.
- Migration requirements.
- Dependencies.
- Estimated implementation effort, when reasonably supportable.
- Potential regression risks.
- Impact on existing assets and artifacts.

Clearly distinguish estimates from measured information.

### Related ADRs

Identify relationships with other architectural decisions.

Classify relationships where appropriate:

- Depends on.
- Enables.
- Constrains.
- Conflicts with.
- Supersedes.
- Is superseded by.
- Shares a common decision driver.

### Retrospective assessment

Evaluate the decision using the evidence now available.

Address:

- Whether the decision achieved its intended objectives.
- Whether its consequences were acceptable.
- Whether its trade-offs respected the original mission priorities.
- Whether important risks were overlooked.
- Whether the same decision would be recommended again.
- Under which circumstances an alternative would be preferable.

Do not defend a decision merely because it was implemented.

### Evidence confidence

Classify the evidential confidence of the ADR as:

- High.
- Medium.
- Low.
- Unverified.

Explain the classification.

Assess confidence separately for:

- The existence of the architectural choice.
- The historical rationale.
- The alternatives considered.
- The observed consequences.

A decision may have strong implementation evidence and weak historical rationale evidence.

## 3. Architectural decision inventory

Create a consolidated inventory of all identified architectural decisions.

For each decision, include:

- ADR identifier.
- Title.
- Architectural domain.
- Status.
- Architectural significance.
- Affected quality attributes.
- Evidence confidence.
- Reversibility.
- Associated risks.
- Verification status.

Classify architectural impact as:

- High.
- Medium.
- Low.

Define the classification criteria before evaluating individual decisions.

High-impact decisions include choices that materially influence fundamental architecture, primary mission priorities, multiple subsystems, or the cost and feasibility of future changes.

## 4. Architectural decision dependency map

Create a dependency map showing relationships between significant architectural decisions.

Identify:

- Foundational decisions.
- Decisions that enable subsequent choices.
- Decisions that constrain subsequent choices.
- Groups of mutually reinforcing decisions.
- Conflicting decisions.
- Superseded decisions.
- Architectural bottlenecks.
- Decisions with substantial downstream consequences.

Produce both a machine-readable representation and a human-readable diagram.

The dependency map must reflect evidenced architectural relationships, not merely conceptual similarities.

Clearly distinguish inferred relationships from directly evidenced dependencies.

## 5. Requirements traceability

Create a traceability matrix connecting architectural decisions to the original mission.

For each relevant requirement or priority, identify:

- Original requirement.
- Associated ADRs.
- Architectural contribution.
- Relevant trade-offs.
- Supporting evidence.
- Verification status.
- Identified conflicts.
- Remaining uncertainties.

Identify requirements that lack identifiable architectural support.

Identify decisions that do not clearly contribute to any original requirement, constraint, or quality attribute.

Do not assume that every functional requirement requires a dedicated ADR.

## 6. Architectural risks and technical debt

Identify significant risks and technical debt introduced, accepted, or left unresolved by architectural decisions.

For each item, document:

- Description.
- Originating ADRs.
- Affected quality attributes.
- Potential consequences.
- Available evidence.
- Severity.
- Likelihood, when reasonably assessable.
- Existing mitigation measures.
- Recommended future actions.
- Conditions under which remediation becomes necessary.

Distinguish deliberate technical debt from accidental architectural shortcomings.

Distinguish observed problems from potential risks.

## 7. Most consequential architectural decisions

Identify the five architectural decisions that had the greatest impact on the project outcome.

Evaluate their impact on:

- Architectural fidelity.
- Visual quality.
- Navigation and interaction.
- Rendering performance.
- Implementation complexity.
- Development feasibility.
- Maintainability.
- Future evolution.
- Other architectural decisions.

For each selected decision, explain:

- Why it was selected.
- What evidence supports its significance.
- Which outcomes it influenced.
- Which subsequent decisions depended on it.
- What might have changed under a different architectural approach.

Clearly label counterfactual analysis as hypothetical.

Do not confuse architectural importance with implementation effort.

A decision that required little implementation effort may have had substantial architectural consequences.

## 8. Architectural retrospective

Produce a consolidated retrospective of the architecture.

Identify:

- The overall architectural strategy.
- The strongest architectural decisions.
- The weakest architectural decisions.
- The most consequential trade-offs.
- Decisions that respected the original mission priorities.
- Decisions that compromised those priorities.
- Decisions that should be preserved.
- Decisions that should be reconsidered.
- Decisions that should be reversed.
- Architectural opportunities that were overlooked.
- Lessons applicable to future autonomous software development missions.

The retrospective must be evidence-based.

Do not equate a successful project outcome with universally sound architectural decisions.

Do not equate an unsuccessful project outcome with universally poor architectural decisions.

# EXECUTION

Use a progressive, evidence-driven documentation and verification process.

## Phase 1 — Evidence inventory

Inspect the available project artifacts and execution records.

Establish:

- Available evidence sources.
- Missing evidence sources.
- Reliability of each source.
- Relevant project chronology.
- Known limitations of retrospective reconstruction.

Create an evidence inventory with stable references.

Do not begin by inventing a plausible architectural narrative.

Begin with the available evidence.

## Phase 2 — Independent architectural discovery

Instantiate an independent architecture discovery agent.

Provide the agent with the original mission specification and available project artifacts.

Do not provide a proposed ADR inventory or generated ADR documents.

The agent must independently identify architecturally significant choices evidenced by the project.

Preserve its original discovery report.

The implementation agent must also perform its own architectural discovery without access to the independent agent's findings until its initial inventory is complete.

## Phase 3 — Inventory reconciliation

Compare the independently produced decision inventories.

Identify:

- Common decisions.
- Decisions identified by only one agent.
- Differences in architectural significance assessments.
- Duplicate decisions.
- Missing decisions.
- Inappropriate fragmentation.
- Inappropriate consolidation.
- Trivial choices incorrectly classified as architectural decisions.

Establish a reconciled inventory.

Preserve disagreements and their resolution criteria.

Do not silently exclude inconvenient decisions.

Any exclusion from the reconciled inventory must be explicitly justified and independently accepted.

## Phase 4 — ADR production

Produce the individual ADR documents.

Use the required ADR structure.

Associate factual claims with supporting evidence.

Explicitly identify missing historical information.

Separate documented historical decisions from retrospective architectural analysis.

## Phase 5 — Architectural synthesis

Produce:

- Consolidated ADR inventory.
- Architectural dependency map.
- Requirements traceability matrix.
- Risk and technical debt register.
- Architectural retrospective.
- Ranking of the five most consequential decisions.

Analyze the architecture as a system of interconnected choices rather than a collection of isolated documents.

## Phase 6 — Independent verification

Submit the resulting artifacts to the independent verification agents described in the VERIFICATION section.

Each evaluator must form its own conclusions.

Do not provide the ADR-producing agent's self-assessment or defenses before the evaluators complete their initial reviews.

Preserve all original evaluation reports.

## Phase 7 — Iterative refinement

Correct documentation defects identified by the independent evaluators.

Prioritize corrections according to:

1. Factual inaccuracies.
2. Unsupported historical claims.
3. Missing high-impact decisions.
4. Missing architecturally significant decisions.
5. Evidence and traceability deficiencies.
6. Architectural inconsistencies.
7. Missing trade-offs, consequences, and risks.
8. Clarity and presentation issues.

Resubmit affected artifacts for independent verification.

Repeat the process until all acceptance gates pass or a genuine blocker prevents further progress.

Do not modify the original implementation to make the ADR catalog easier to validate.

# VERIFICATION

Use three independent verification agents.

The ADR-producing agent must not be the sole evaluator of its own work.

Independent evaluators must operate in separate evaluation contexts and produce their own findings.

If independent subagents cannot actually be instantiated, explicitly document the limitation.

Do not represent self-evaluation as independent verification.

## Defect severity

All evaluators must classify defects using the following severity levels:

- Critical: Fabrication, material factual misrepresentation, or a fundamental failure of documentation integrity.
- Major: Missing high-impact decisions, substantial inaccuracies, significant unsupported claims, or serious traceability failures.
- Moderate: Material documentation deficiencies that reduce architectural understanding or auditability.
- Minor: Limited imperfections that do not materially compromise factual integrity, completeness, or auditability.

Every reported defect must include:

- Description.
- Severity.
- Affected ADRs or artifacts.
- Supporting evidence.
- Concrete remediation criteria.

A minor severity classification cannot override a mandatory acceptance criterion.

## Gate 1 — Architectural discovery and completeness

Assign an independent architecture discovery agent.

During initial discovery, provide:

- Original mission specification.
- Source code.
- Project structure.
- Configuration and dependency files.
- Intermediate artifacts.
- Available execution records.
- Version history, when available.
- Test and benchmark results.
- Final implementation.

Do not provide the generated ADR catalog during initial discovery.

The agent must independently identify architecturally significant decisions.

For each identified decision, establish:

- Architectural concern addressed.
- Observable implementation choice.
- Architectural significance.
- Impact on quality attributes.
- Supporting evidence.

Only after independent discovery is complete should the agent receive the generated ADR catalog.

Compare both inventories and establish the reconciled inventory.

Verify:

- Missing architectural decisions.
- Incorrectly documented decisions.
- Duplicate ADRs.
- Unnecessarily fragmented decisions.
- Unrelated decisions incorrectly consolidated.
- Trivial implementation choices incorrectly classified as architectural decisions.
- Significant implicit architectural decisions.
- Superseded decisions missing from the historical record.

Calculate coverage using the reconciled inventory as the denominator.

High-impact coverage:

Number of documented high-impact decisions divided by the total number of independently accepted high-impact decisions.

Overall coverage:

Number of documented architecturally significant decisions divided by the total number of independently accepted architecturally significant decisions.

An ADR counts toward coverage only when it accurately identifies a distinct architectural choice and provides identifiable evidence of that choice.

An unverified historical rationale does not invalidate coverage when the underlying architectural choice is evidenced.

Acceptance requires:

- 100% coverage of independently identified high-impact architectural decisions.
- At least 95% coverage of all independently identified architecturally significant decisions.
- No unresolved major omissions.
- No significant duplication or inappropriate fragmentation.
- Explicit justification and independent acceptance of all inventory exclusions.
- No unresolved defects above minor severity.

## Gate 2 — Factual accuracy and evidential integrity

Assign an independent evidence auditor.

Provide:

- Complete ADR catalog.
- Original mission specification.
- Source code.
- Configuration files.
- Available execution records.
- Intermediate artifacts.
- Version history, when available.
- Test results.
- Benchmark results.
- Existing verification reports.

Verify every ADR against the available evidence.

Classify each significant factual claim as:

- Directly evidenced.
- Corroborated by multiple sources.
- Retrospectively inferred.
- Unsupported.
- Contradicted by available evidence.

Explicitly distinguish:

- What was implemented.
- What was demonstrably decided.
- What alternatives were actually considered.
- What rationale was documented at decision time.
- What rationale was reconstructed retrospectively.
- What consequences were measured.
- What consequences are expected or hypothetical.

Actively investigate:

- Fabricated decision histories.
- Invented alternatives.
- Retrospective rationalization presented as historical fact.
- Unsupported performance claims.
- Unsupported quality improvement claims.
- Misrepresented experiments.
- Incorrect descriptions of implementation.
- Missing evidence.
- Contradictions between ADRs and project artifacts.
- Unsupported causal claims.

Acceptance requires:

- 100% of accepted ADRs supported by identifiable evidence of the underlying architectural choice.
- All material factual claims supported by evidence or explicitly qualified.
- Zero fabricated decisions, alternatives, experiments, measurements, or historical events.
- Zero retrospective interpretations presented as contemporaneously documented facts.
- Zero unresolved contradictions with the implementation.
- All significant evidential limitations explicitly documented.
- No unresolved defects above minor severity.

Potential architectural decisions without sufficient implementation evidence must be recorded separately as unverified candidates.

They must not be counted as verified ADRs or used to inflate coverage.

Missing historical rationale is acceptable when explicitly acknowledged.

Unsupported historical certainty is not acceptable.

## Gate 3 — Architectural documentation quality and coherence

Assign an independent architecture reviewer.

Provide:

- Original mission specification.
- Verified ADR catalog.
- Independent architectural discovery report.
- Evidence audit report.
- Relevant implementation artifacts.
- Verification and performance results.
- Architectural dependency map.
- Requirements traceability matrix.
- Risk and technical debt register.
- Architectural retrospective.

Evaluate the documented architecture as a system of interconnected decisions.

Verify:

- Alignment with original mission priorities.
- Consistency between architectural decisions.
- Explicit identification of trade-offs.
- Appropriate consideration of quality attributes.
- Identification of significant risks.
- Identification of technical debt.
- Appropriate treatment of environmental constraints.
- Identification of dependencies between decisions.
- Accuracy of reversibility assessments.
- Recognition of unsuccessful or superseded decisions.
- Quality of retrospective assessments.

Use the following weighted evaluation rubric:

| Criterion | Weight |
|---|---:|
| Architectural significance and completeness | 20% |
| Clarity of context and decision drivers | 15% |
| Quality of documented rationale | 15% |
| Explicitness of trade-offs and consequences | 15% |
| Evidence quality and traceability | 20% |
| Cross-decision coherence | 10% |
| Risk and reversibility assessment | 5% |

Score each criterion from 0 to 10.

Define detailed evaluation anchors before reviewing the catalog.

Use the following general scoring anchors:

- 0: Absent or fundamentally invalid.
- 2: Substantially deficient.
- 4: Incomplete and unreliable.
- 6: Adequate but materially limited.
- 8: Strong, with limited deficiencies.
- 9: Excellent, with only minor deficiencies.
- 10: Exceptional, with no identifiable material deficiencies.

Do not penalize an ADR merely for acknowledging unavailable historical information.

Do penalize unsupported certainty, concealed uncertainty, and invented explanations.

Acceptance requires:

- Weighted catalog quality score of at least 9.0 out of 10.
- No individual evaluation criterion below 8.0.
- Every identified significant architectural inconsistency documented.
- Every identified conflict with original mission priorities documented.
- Every identified significant architectural risk or technical debt item associated with its originating decisions.
- No unresolved documentation defects above minor severity.

The purpose of this gate is to verify the quality and integrity of the architectural record.

A poor architectural decision may be documented in an excellent ADR.

Do not require architectural decisions to be correct in order for their documentation to be accepted.

## Independent assessment of the five most consequential decisions

The independent architecture reviewer must produce a separate ranking of the five architectural decisions with the greatest impact on the project outcome.

Do not provide the ADR-producing agent's ranking before the independent ranking is complete.

Compare both rankings.

For each selected decision, evaluate:

- Impact on original mission priorities.
- Impact on implementation feasibility.
- Impact on quality attributes.
- Impact on architectural complexity.
- Impact on future evolution.
- Impact on other architectural decisions.
- Strength of supporting evidence.

Distinguish observed impact from hypothetical or expected impact.

Document disagreements between the independent reviewer and the ADR-producing agent.

Do not force agreement.

The purpose is to expose differences in architectural judgment, not manufacture consensus.

Acceptance requires:

- Both rankings completed independently.
- Every selected decision supported by explicit architectural significance criteria.
- Supporting evidence identified.
- Disagreements explicitly documented.
- Observed consequences distinguished from hypothetical consequences.

## Verification integrity

All independent evaluators must:

- Produce their own findings.
- Reference concrete evidence.
- Classify defects by severity.
- Provide actionable remediation criteria.
- Distinguish observations from interpretations.
- Explicitly document uncertainty.
- Preserve their original evaluation reports.

The ADR-producing agent must:

- Preserve initial verification findings.
- Record all documentation corrections.
- Resubmit affected artifacts for independent verification.
- Preserve reassessment results.
- Maintain a complete verification history.
- Distinguish verified requirements from unverified requirements.
- Never fabricate independent evaluations.
- Never selectively omit unfavorable findings.
- Never lower acceptance thresholds during execution.
- Never confuse plausible architectural explanations with evidenced architectural decisions.

If a verification gate cannot be executed, mark it as NOT VERIFIED.

Do not mark an unexecuted gate as passed.

# DELIVERABLES

Produce a complete, organized, independently verifiable architectural documentation package.

## 1. Executive architectural summary

Provide a concise overview of:

- Overall architectural strategy.
- Foundational decisions.
- Principal quality attributes.
- Most significant trade-offs.
- Architectural strengths.
- Architectural weaknesses.
- Evidential limitations.

## 2. Evidence inventory

Provide an indexed inventory of the available evidence sources.

For each source, document:

- Identifier.
- Location.
- Description.
- Evidence type.
- Availability.
- Relevant limitations.
- Associated ADRs.

## 3. ADR catalog

Provide a consolidated, indexed catalog of all architecturally significant decisions.

Include:

- ADR identifier.
- Title.
- Status.
- Architectural impact.
- Affected quality attributes.
- Evidence confidence.
- Reversibility.
- Verification status.
- Link to the individual ADR document.

## 4. Individual ADR documents

Provide one Markdown document per architecturally significant decision.

Use consistent identifiers, structure, terminology, and evidence references.

Include all mandatory ADR fields.

## 5. Architectural decision dependency map

Provide:

- Human-readable architectural decision diagram.
- Machine-readable dependency representation.
- Identification of foundational decisions.
- Identification of conflicting decisions.
- Identification of significant downstream dependencies.

## 6. Requirements traceability matrix

Provide a complete matrix connecting the original mission requirements, constraints, priorities, and quality attributes to relevant architectural decisions.

Include supporting evidence and verification status.

## 7. Architectural risk and technical debt register

Provide an organized inventory of architectural risks and technical debt.

Associate each item with its originating architectural decisions.

Include severity, evidence, consequences, mitigation options, and recommended future actions.

## 8. Most consequential decisions report

Provide:

- ADR-producing agent's ranking of the five most consequential architectural decisions.
- Independent reviewer's ranking.
- Evidence supporting each ranking.
- Comparison of both rankings.
- Documented disagreements.
- Relevant counterfactual analysis.

## 9. Architectural retrospective

Provide a consolidated assessment identifying:

- Decisions worth preserving.
- Decisions worth reconsidering.
- Decisions worth reversing.
- Unsuccessful architectural approaches.
- Significant architectural lessons.
- Recommendations for future autonomous software development missions.

## 10. Independent discovery report

Preserve the original independent architectural discovery report.

Include:

- Independently discovered decisions.
- Architectural significance assessments.
- Supporting evidence.
- Initial inventory comparison.
- Reconciled inventory.
- Justified exclusions.
- Coverage calculations.

## 11. Independent verification reports

Provide the original reports from all three independent verification agents.

Include:

- Initial findings.
- Defect classifications.
- Supporting evidence.
- Remediation criteria.
- Documentation corrections.
- Reassessment results.
- Final acceptance decisions.

## 12. Unverified decisions and missing evidence register

Provide a separate register of:

- Unverified architectural decision candidates.
- Missing historical rationale.
- Unverified alternatives.
- Unverified consequences.
- Unavailable evidence.
- Remaining uncertainties.

For each item, explain what additional evidence would be necessary to establish greater confidence.

## 13. Final mission report

Provide a concise, evidence-based final report containing:

- Mission status: COMPLETE or INCOMPLETE.
- Total number of independently identified architectural decisions.
- Total number of documented architectural decisions.
- Number of high-impact architectural decisions.
- High-impact decision coverage percentage.
- Overall architectural decision coverage percentage.
- Number of contemporaneously documented decisions.
- Number of retrospectively reconstructed decisions.
- Number of unverified decision candidates.
- Number of decisions with unknown historical rationale.
- Number of superseded or rejected decisions.
- Independent weighted documentation quality score.
- Outstanding documentation defects by severity.
- Architectural risks and technical debt summary.
- Independent verification gate results.
- Known evidential limitations.
- Identified blockers.
- Remaining work required for acceptance.
- Links or paths to all supporting deliverables.

If any mandatory acceptance criterion cannot be satisfied or verified, declare the mission INCOMPLETE.

Deliver all completed artifacts regardless of final mission status.

The final report must be consistent with the actual verification results.

The objective is not to produce a convincing architectural narrative. The objective is to produce a trustworthy architectural record.

# DONE WHEN

All three independent verification gates pass; 100% of independently identified high-impact architectural decisions and at least 95% of all independently identified architecturally significant decisions are documented; every accepted ADR is grounded in identifiable evidence; every material factual claim is supported or explicitly qualified; no fabricated history, unsupported certainty, or unresolved contradiction remains; all significant trade-offs, risks, dependencies, and conflicts with mission priorities are documented; the five most consequential decisions have been independently assessed; the catalog achieves a weighted quality score of at least 9.0/10 with no individual criterion below 8.0; no unresolved documentation defect above minor severity remains; and all required deliverables and verification evidence are available.