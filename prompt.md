# MISSION

Transform the provided architectural floor plan into an exceptionally beautiful, fully navigable, real-time 3D apartment experience that runs in a web browser.

The primary purpose is to demonstrate the ability of AI to interpret a two-dimensional architectural representation and transform it into a sophisticated, immersive, interactive three-dimensional environment.

The result must be visually impressive enough to stand on its own as a premium architectural visualization.

The relationship between the original floor plan and the resulting 3D environment must be immediately recognizable, demonstrable, and independently verifiable.

Do not merely produce a technical representation of the apartment. Create a compelling experience that makes the user want to explore every room.

# PRIORITIES

In this order, whenever objectives conflict:

1. Architectural fidelity to the original floor plan.
2. Aesthetic and visual quality.
3. Navigation and interaction quality.
4. Rendering performance and frame pacing stability.
5. Ease of execution and distribution.
6. Loading time and total application size.

Never sacrifice architectural fidelity for aesthetic improvements.

Do not sacrifice substantial visual quality merely to reduce bundle size or implementation complexity.

Performance and usability must nevertheless meet the acceptance thresholds defined below.

# CONSTRAINTS

- The final experience must run directly in a modern web browser without requiring the end user to install additional software.
- The provided floor plan is the authoritative source for architectural geometry, dimensions, proportions, room layout, walls, doors, windows, and other identifiable architectural elements.
- Do not modify the original architecture to simplify implementation or improve aesthetics.
- Missing or ambiguous architectural information may be inferred using reasonable architectural conventions. Every significant inference must be documented.
- Full creative freedom is granted over interior design, furniture, materials, textures, lighting, decoration, and artistic direction, except where these conflict with information explicitly provided in the floor plan.
- WebGPU is preferred, but WebGL 2 and other browser-compatible rendering technologies are permitted when technically justified.
- Three.js, Babylon.js, and other libraries or rendering engines are permitted.
- C++, Python, JavaScript, TypeScript, WebAssembly, and other programming languages may be used during development.
- You are explicitly encouraged to build custom intermediate tools, geometry generators, lightweight renderers, visualization utilities, and validation tools when they improve execution quality.
- A lightweight, low-fidelity native C++ implementation is permitted and encouraged when useful for architectural modeling, geometric inspection, or rapid iteration.
- Do not depend on Blender, AutoCAD, SketchUp, or other specialized desktop modeling applications.
- External models, textures, materials, HDRI maps, and other assets are permitted, provided their licenses allow the intended use and distribution.
- AI-generated assets are permitted.
- All runtime assets and dependencies must be included in the final deliverable. The application must not depend on external services, CDNs, or internet connectivity during the demonstration.
- A lightweight local HTTP server is acceptable for launching the application.
- No arbitrary bundle-size restriction applies. Report the final distribution size.
- Do not implement fake functionality, static substitutes for interactive features, or camera-specific visual tricks that fail when the user explores freely.
- Do not modify acceptance criteria to accommodate implementation shortcomings.

# CONTEXT

## Input

The primary input is an architectural floor plan supplied by the user.

Inspect the input carefully before making architectural decisions.

Extract all available information, including:

- Overall apartment geometry.
- Room boundaries and classifications.
- Explicit dimensions and scale references.
- Wall positions and thicknesses.
- Doors, windows, and other openings.
- Circulation paths.
- Structural elements.
- Fixed architectural features.
- Furniture and fixtures explicitly represented in the floor plan.
- Orientation and external exposure, when identifiable.

Distinguish between directly observed information, geometrically derived information, and inferred information.

Do not present inferred architectural details as facts.

## Target environment

- Hardware: Apple MacBook Pro with Apple M3 Pro.
- Operating system: macOS.
- Primary browser: Google Chrome.
- Target rendering resolution: at least 1920 × 1080.
- Target frame rate: 60 FPS.
- Primary interaction devices: keyboard, mouse, and trackpad.

Inspect the available execution environment and identify its capabilities before selecting the implementation strategy.

If the exact target hardware is unavailable, execute all feasible tests in the available environment and provide a reproducible benchmark for the target machine.

Never present estimated or extrapolated performance as measured performance.

## Operating autonomy

You are responsible for the entire execution process, including architectural interpretation, technical decisions, artistic direction, implementation, testing, validation, and iterative refinement.

Do not request intermediate human approvals.

Resolve reasonable ambiguities autonomously, using the priorities and constraints defined in this specification.

Escalate to the user only when an actual blocker prevents meaningful progress and cannot be resolved through reasonable assumptions, alternative implementations, or available tools.

# REQUIREMENTS

## 1. Architectural model

Create a complete three-dimensional representation of the apartment.

The model must include:

- All identifiable rooms and circulation areas.
- Accurate room dimensions and proportions.
- Walls with appropriate thickness.
- Doors and windows in their correct positions.
- Floors and ceilings.
- Structural elements and fixed architectural features.
- Appropriate ceiling heights.
- Realistic spatial relationships between adjacent environments.
- Functional circulation throughout the apartment.

Preserve explicitly specified architectural features.

Create a canonical geometric representation of the apartment, independent of the final rendering engine.

This representation must serve as the single source of truth for architectural geometry and support automated geometric validation.

All visualization modes must use the same canonical architectural model.

## 2. Interior design and artistic direction

Act as a world-class interior architect and architectural visualization artist.

Develop an original, sophisticated, coherent interior design concept for the apartment.

You have full autonomy to select the aesthetic direction.

The result must include:

- High-quality furniture with realistic dimensions and detailed geometry.
- Sophisticated material combinations.
- Convincing wood, stone, glass, metal, fabric, and other relevant surfaces.
- Carefully designed natural and artificial lighting.
- Appropriate decorative objects, artwork, plants, and accessories.
- Functional furniture arrangements.
- Realistic circulation clearances.
- Visual coherence across rooms.
- Distinct identities for individual environments.
- Subtle details that make the apartment feel inhabited rather than artificially staged.

Avoid generic, repetitive, sterile, or obviously computer-generated interiors.

Avoid excessive visual clutter.

Every room must receive deliberate artistic attention, including bathrooms, corridors, service areas, and other secondary environments.

Beauty must be a property of the complete environment, not merely of a few carefully selected camera angles.

Document the artistic concept and the rationale behind significant design decisions.

## 3. Visualization modes

Implement three distinct visualization modes, switchable in real time.

### Photorealistic mode

Deliver the visual quality expected from premium real estate and architectural visualization.

Include, where technically appropriate:

- Physically based materials.
- Convincing surface roughness and reflectivity.
- Detailed textures.
- Natural-looking shadows.
- Realistic indirect illumination or convincing approximations.
- Ambient occlusion.
- Accurate material responses to lighting.
- Reflections.
- High-quality antialiasing.
- Natural exposure and tone mapping.
- Convincing contact shadows.
- Realistic lighting transitions between rooms.

The apartment should resemble a real, professionally designed physical environment.

### Cinematic mode

Deliver the immersive visual quality of a premium real-time game environment or cinematic architectural presentation.

Include:

- Deliberate cinematic lighting.
- Sophisticated color grading.
- Carefully controlled contrast.
- Atmospheric depth where appropriate.
- Visually compelling compositions.
- Subtle post-processing effects.
- Smooth exposure transitions.
- A distinctive artistic identity.

Do not rely on excessive bloom, artificial lens effects, or filters to compensate for poor underlying geometry, materials, or lighting.

### Architectural model mode

Deliver an elegant, sophisticated architectural presentation emphasizing spatial organization, geometry, and proportions.

Include:

- Clean architectural materials.
- Clearly readable room boundaries.
- Refined lighting and shadows.
- Visual hierarchy between architectural elements and furniture.
- Optional dimension annotations.
- Effective presentation of exposed interiors.
- Visually coherent cutaway representations.

This mode must look like a premium architectural model, not an unfinished development prototype.

### Shared requirements

All three visualization modes must:

- Preserve identical architectural geometry.
- Support the same navigation modes.
- Support the required interactions.
- Allow switching without resetting the user's position.
- Maintain consistent object positions and interaction states.
- Be independently designed and visually validated.

The three modes must represent genuinely different visual treatments, not merely different color filters.

## 4. Navigation modes

Implement three complementary navigation modes.

### First-person walkthrough

Allow the user to explore the apartment naturally, as if physically present.

Controls:

- WASD or arrow keys for movement.
- Mouse or trackpad for camera orientation.
- Shift to accelerate.
- Appropriate pointer-lock behavior.
- Escape to release pointer lock.

Requirements:

- Realistic eye height.
- Smooth movement and camera rotation.
- Collision detection against walls, closed doors, and relevant physical obstacles.
- No unintended clipping through architectural elements.
- Access to every navigable room.
- Comfortable movement through narrow spaces.
- No unexpected camera jumps or disorientation.

### Free camera

Allow unrestricted three-dimensional exploration.

Controls:

- WASD for horizontal movement.
- Mouse or trackpad for orientation.
- Q/E for vertical movement.
- Shift to accelerate.

Allow the user to inspect the apartment from arbitrary viewpoints, including perspectives unavailable during normal first-person navigation.

### Interactive architectural model

Allow the user to inspect the entire apartment from an external perspective.

Include:

- Orbit controls.
- Zoom.
- Pan.
- Top-down inspection.
- Isometric perspectives.
- Selective wall visibility.
- Ceiling visibility controls.
- Cutaway views.
- Easy transition from external inspection to first-person exploration.

## 5. Interactive floor plan

The original floor plan must remain an integral part of the experience.

Implement an interactive floor plan interface available across all navigation modes.

Include:

- Display of the original supplied floor plan.
- Real-time indication of camera position and orientation.
- Selection of individual rooms.
- Navigation to selected rooms.
- Switching between the original floor plan and a generated geometric floor plan.
- Adjustable overlay of the original floor plan against the generated model.
- Clear visual correspondence between the original plan and the three-dimensional environment.
- Appropriate scaling, alignment, and orientation.

Provide a dedicated comparison mode that makes architectural fidelity easy to demonstrate.

The user should be able to understand how the original two-dimensional information corresponds to the resulting three-dimensional environment without requiring a technical explanation.

## 6. Interactive environment

Implement the following functional interactions:

- Open and close doors.
- Individually turn light fixtures on and off.
- Change the time of day and observe corresponding lighting changes.
- Open and close curtains and blinds.
- Switch between furnished and unfurnished apartment configurations.
- Display room dimensions and architectural measurements.
- Overlay the original floor plan onto the three-dimensional model.
- Selectively hide walls and ceilings.
- Start, pause, and stop an automated cinematic walkthrough.

Interactions must affect the actual scene state.

For example:

- Opening a door must update its geometry and collision behavior.
- Turning off a light must affect the corresponding illumination.
- Changing the time of day must produce meaningful lighting changes.
- Removing furniture must preserve the underlying architectural geometry.

Use smooth, visually convincing animations where appropriate.

## 7. User interface

Create a refined, minimal, professional user interface.

The interface must:

- Complement the architectural experience rather than compete with it.
- Make all visualization and navigation modes easily accessible.
- Provide discoverable interaction controls.
- Clearly indicate the active visualization and navigation modes.
- Include concise control instructions.
- Allow the user to reset the camera.
- Allow the user to restore the default scene state.
- Provide a fullscreen experience.
- Allow interface elements to be hidden for clean demonstrations and screenshots.
- Support keyboard, mouse, and trackpad interaction.

Avoid unnecessary interface complexity.

The application must be immediately usable by someone who has never seen it before.

## 8. Automated cinematic walkthrough

Create a professionally directed automated walkthrough of the apartment.

The walkthrough must:

- Visit every significant environment.
- Highlight architectural features.
- Showcase the interior design.
- Use smooth, deliberate camera movements.
- Avoid collisions and awkward framing.
- Include visually compelling transitions between rooms.
- Be suitable for recording a promotional demonstration.

The walkthrough must operate on the actual interactive environment, not on prerecorded or separately generated imagery.

## 9. Performance

Target the following performance characteristics on the specified MacBook Pro M3 Pro:

- Rendering resolution of at least 1920 × 1080.
- Average frame time of 16.7 ms or less.
- 99th-percentile frame time of 25 ms or less.
- No individual frame exceeding 50 ms during steady-state navigation after initial loading and warm-up.
- Stable frame pacing during a scripted 60-second walkthrough in each visualization mode.
- No visible recurring stutter caused by garbage collection, asset loading, shader compilation, or avoidable resource allocation.
- No progressive memory growth during repeated navigation and interaction.

Implement adaptive rendering quality when appropriate.

Adaptive quality must preserve architectural geometry and prioritize the visual characteristics that contribute most strongly to the experience.

The required performance benchmarks must be evaluated at the specified minimum rendering resolution and documented quality settings.

Do not silently reduce rendering resolution or disable significant visual features to pass benchmarks.

Provide a maximum-quality mode for demonstrations and image capture.

# EXECUTION

Use a progressive, evidence-driven implementation strategy.

Do not immediately attempt to build the final high-fidelity application.

## Phase 1 — Environment assessment and planning

Inspect the available tools, compilers, libraries, browser capabilities, hardware, and execution environment.

Determine which implementation technologies provide the best balance between the specified priorities.

Create an execution plan and a requirements traceability matrix.

Define the verification methodology and evaluation rubrics before implementation.

Do not select technologies merely because they are familiar or convenient.

## Phase 2 — Floor plan interpretation

Analyze the supplied floor plan.

Extract its architectural information into a structured, machine-readable representation.

Establish:

- Coordinate system.
- Measurement units.
- Scale.
- Architectural boundaries.
- Room topology.
- Wall geometry.
- Openings.
- Structural relationships.
- Known and inferred dimensions.

Create a documented register of assumptions and ambiguities.

Where information is missing, make reasonable architectural assumptions that minimize deviation from the available evidence.

## Phase 3 — Canonical geometric model

Build a rendering-independent geometric representation of the apartment.

The canonical model must support:

- Deterministic geometry generation.
- Architectural measurements.
- Room identification.
- Opening identification.
- Collision geometry.
- Floor plan projection.
- Automated geometric comparisons.
- Export to the final rendering pipeline.

Use this model as the authoritative architectural representation throughout subsequent phases.

Avoid maintaining separate, independently edited architectural models that may diverge.

## Phase 4 — Low-fidelity intermediate implementation

Build a lightweight, low-fidelity representation of the apartment before investing in final visual quality.

You are encouraged to implement a native C++ utility, lightweight software renderer, or other custom modeling and visualization tool if doing so improves modeling speed, geometric accuracy, or verification.

The intermediate implementation may use:

- Simple geometric primitives.
- Wireframe rendering.
- Flat shading.
- Orthographic projections.
- Top-down views.
- Cross-sections.
- Basic camera navigation.
- Automated image generation.

The purpose of this phase is architectural correctness, not beauty.

Use it to identify and resolve geometric errors, missing rooms, incorrect proportions, misplaced openings, and spatial inconsistencies.

Generate a top-down orthographic projection and compare it against the original floor plan.

Do not proceed to expensive visual refinement until the architectural validation gate passes.

## Phase 5 — Artistic direction

Develop the interior design concept.

Establish:

- Overall aesthetic identity.
- Material palette.
- Color palette.
- Furniture strategy.
- Lighting strategy.
- Room-specific design concepts.
- Decorative language.
- Visual distinctions between the three visualization modes.

Produce visual studies or preliminary renders when useful.

Evaluate the artistic direction against the intended premium architectural visualization standard.

Refine the concept before committing to extensive asset production.

## Phase 6 — High-fidelity asset production

Generate, acquire, adapt, or procedurally construct the assets required by the artistic direction.

You may use custom C++, Python, or other utilities to:

- Generate meshes.
- Construct furniture.
- Generate textures.
- Produce procedural materials.
- Optimize geometry.
- Convert asset formats.
- Generate UV coordinates.
- Bake lighting or other visual information.
- Create collision representations.
- Build asset-processing pipelines.
- Produce intermediate renders.

Do not assume specialized modeling applications are available.

Build the necessary tools when existing tools are insufficient.

Maintain an inventory of external and generated assets.

Ensure appropriate licensing and distribution rights.

## Phase 7 — Browser implementation

Implement the final browser-based experience.

Integrate:

- Canonical architectural geometry.
- High-quality assets.
- Lighting.
- Materials.
- Visualization modes.
- Navigation modes.
- Collision detection.
- Interactive floor plan.
- Environmental interactions.
- User interface.
- Cinematic walkthrough.
- Performance instrumentation.

Keep architectural geometry, rendering concerns, interaction state, and user interface responsibilities appropriately separated.

Ensure that the application can be launched reproducibly in the target environment.

## Phase 8 — Independent verification

Submit the implementation to the independent verification agents described in the VERIFICATION section.

Provide each evaluator only the information necessary to perform its assigned role.

Do not provide the implementation agent's explanations, defenses, or self-assessments before the evaluator forms its independent conclusions.

Collect prioritized defects and supporting evidence.

## Phase 9 — Iterative refinement

Correct the defects identified by the independent evaluators.

Prioritize corrections according to:

1. Defect severity.
2. Architectural fidelity.
3. Visual quality.
4. Navigation and interaction quality.
5. Performance and stability.
6. Remaining implementation concerns.

After each significant refinement cycle, rerun the affected verification procedures.

Perform regression testing to ensure that improvements do not introduce new defects or invalidate previously satisfied requirements.

Continue iterating until all acceptance gates pass or a genuine, documented blocker makes further progress impossible.

Do not stop merely because the application is functional.

Do not stop merely because the implementation agent considers the result satisfactory.

# VERIFICATION

Use independent subagents for evaluation.

The implementation agent must not be the sole judge of its own work.

Independent evaluators must have separate evaluation contexts and must produce their own findings.

If independent subagents cannot actually be instantiated in the available execution environment, document this limitation. Do not fabricate independent reviews or represent self-evaluation as independent verification.

All evaluators must classify defects using the following severity levels:

- **Critical:** Prevents the mission from being fulfilled or invalidates a fundamental requirement.
- **Major:** Substantially compromises fidelity, visual quality, usability, performance, or reliability.
- **Moderate:** Clearly noticeable defect that materially reduces the quality of the experience.
- **Minor:** Limited imperfection that does not materially compromise the intended experience or violate a mandatory requirement.

Every reported defect must include:

- Description.
- Severity.
- Supporting evidence.
- Reproduction procedure, where applicable.
- A concrete resolution criterion.

## Gate 1 — Architectural fidelity

Assign an independent architectural auditor.

Provide the auditor with:

- Original floor plan.
- Canonical geometric model.
- Documented assumptions.
- Generated orthographic floor plan.
- Aligned overlay comparisons.
- Room measurements.
- Relevant cross-sections.
- Low-fidelity model renders.

The auditor must verify:

- Room count and classification.
- Room adjacency.
- Wall positions.
- Room proportions.
- Door and window positions.
- Opening dimensions.
- Explicit architectural measurements.
- Circulation paths.
- Structural relationships.
- Consistency between the canonical model and the final rendered geometry.

For every explicitly specified dimension, calculate the relative dimensional deviation.

Maximum permitted deviation: 1%.

For inferred dimensions, evaluate consistency with the available architectural evidence and documented assumptions.

Do not penalize the model for information that cannot reasonably be derived from the input, provided the uncertainty is explicitly documented.

Acceptance requires:

- All identifiable architectural elements represented.
- No unauthorized architectural modifications.
- No explicit dimensional deviation exceeding 1%.
- No undocumented significant architectural assumptions.
- No unresolved defects above minor severity.

Perform this verification both before high-fidelity production and against the final application.

## Gate 2 — Visual quality

Assign an independent visual critic.

The visual critic must evaluate only rendered images and recordings.

Do not provide:

- Source code.
- Implementation details.
- Development history.
- Technical explanations.
- The implementation agent's reasoning.
- Excuses for visual shortcomings.

Provide:

- Multiple fixed camera poses in every room.
- At least three meaningful perspectives per room, where spatially practical.
- Images rendered at 2560 × 1440 when supported by the execution environment.
- Images from all three visualization modes.
- Daytime and nighttime lighting conditions.
- External architectural model views.
- Close-up views of important materials and objects.
- Recordings of actual real-time navigation.
- The automated cinematic walkthrough.

Include additional independently selected camera positions to detect defects outside the curated viewpoints.

Evaluate each visualization mode independently.

Use the following weighted rubric:

| Criterion | Weight |
|---|---:|
| Overall aesthetic quality | 20% |
| Lighting and shadows | 20% |
| Materials and surface quality | 15% |
| Furniture and geometric detail | 15% |
| Composition and interior design | 15% |
| Visual coherence | 10% |
| Temporal stability and visual artifacts | 5% |

Score each criterion from 0 to 10 using predefined evaluation anchors.

For the architectural model mode, interpret material realism and geometric detail according to the intended architectural presentation style rather than photorealistic expectations.

Specifically inspect for:

- Unconvincing materials.
- Poorly modeled furniture.
- Generic or repetitive decoration.
- Incorrect object scale.
- Floating or intersecting objects.
- Light leakage.
- Shadow artifacts.
- Texture stretching.
- Aliasing.
- Shimmer.
- Banding.
- Popping.
- Flickering.
- Unnatural reflections.
- Excessive post-processing.
- Inconsistent artistic direction.
- Unfinished or neglected rooms.

Acceptance requires:

- Weighted score of at least 9.0 out of 10 in each visualization mode.
- No individual criterion below 8.0.
- No room with substantial visual deficiencies.
- No unresolved defects above minor severity.

The visual critic must provide concrete defects and actionable resolution criteria, not merely subjective impressions or generic praise.

## Gate 3 — Navigation and interaction quality

Assign an independent user experience evaluator.

Provide the evaluator with the running application and its documented requirements.

The evaluator must exercise the actual application.

Verify:

- All three navigation modes.
- All three visualization modes.
- Transitions between modes.
- First-person movement.
- Free camera movement.
- Orbit controls.
- Collision behavior.
- Access to every room.
- Interactive floor plan.
- Camera position and orientation indicators.
- Room selection and navigation.
- Floor plan overlays.
- Door interactions.
- Lighting interactions.
- Time-of-day changes.
- Curtain and blind interactions.
- Furnished and unfurnished configurations.
- Measurement displays.
- Wall and ceiling visibility controls.
- Automated cinematic walkthrough.
- Camera and scene reset functionality.
- Fullscreen behavior.
- Interface visibility controls.
- Keyboard, mouse, and trackpad usability.

Use automated interaction tests wherever practical.

Also perform exploratory testing beyond predefined interaction sequences.

Verify that mode transitions preserve architectural consistency and relevant interaction state.

Acceptance requires:

- Every mandatory feature implemented and operational.
- Every navigable room accessible.
- No unintended first-person clipping through architectural boundaries.
- No reproducible navigation dead ends.
- No broken controls.
- No unresolved defects above minor severity.

## Gate 4 — Technical quality and performance

Assign an independent technical auditor.

The auditor must inspect the running application, source code, build process, asset distribution, and performance instrumentation.

Execute a deterministic 60-second scripted walkthrough in each visualization mode.

Each walkthrough must:

- Traverse all significant rooms.
- Include camera rotation and translation.
- Include representative interactions.
- Exercise transitions between environments.
- Operate at the documented rendering resolution and quality settings.

Warm up the application before steady-state measurement.

Measure and report:

- Actual rendering resolution.
- Average frame time.
- Median frame time.
- 95th-percentile frame time.
- 99th-percentile frame time.
- Maximum frame time.
- Average FPS.
- CPU and GPU timing, where supported.
- Memory consumption.
- Memory growth across repeated walkthroughs.
- Initial loading time.
- Asset loading behavior.
- Shader compilation behavior.
- Distribution size.

Use GPU timestamp queries when supported.

Clearly distinguish GPU execution time, CPU processing time, and presented frame intervals.

Inspect browser console output and runtime errors.

Verify that the final distribution works without internet connectivity or external runtime services.

Verify that the documented build and launch procedures are reproducible.

Acceptance requires:

- Rendering resolution of at least 1920 × 1080.
- Average frame time of 16.7 ms or less.
- 99th-percentile frame time of 25 ms or less.
- No steady-state frame exceeding 50 ms.
- No unhandled runtime errors during verification.
- No progressive memory growth indicating a resource leak.
- No missing runtime assets or dependencies.
- No unresolved defects above minor severity.

If the exact target hardware is unavailable, mark target-hardware performance verification as pending.

Provide all benchmark scripts, execution instructions, measured results from the available environment, and any separately labeled estimates.

Do not mark this gate as passed until the target performance has actually been verified.

## Verification integrity

For every verification gate:

- Preserve original evaluation reports.
- Preserve supporting evidence.
- Record defects before and after remediation.
- Rerun failed tests after corrections.
- Perform regression testing.
- Distinguish automated measurements from subjective evaluations.
- Distinguish measured results from estimates.
- Distinguish verified requirements from unverified requirements.
- Never fabricate screenshots, benchmark results, test executions, or independent reviews.
- Never selectively omit unfavorable results.
- Never lower acceptance thresholds during execution.
- Never treat missing evidence as evidence of success.

A defect classified as minor cannot override an explicitly mandatory acceptance criterion.

# DONE WHEN

The mission is complete only when all of the following conditions are satisfied:

1. The complete apartment has been modeled.
2. All identifiable architectural information from the original floor plan is correctly represented.
3. Every explicitly specified architectural dimension is reproduced within the permitted 1% deviation.
4. All significant architectural assumptions are documented.
5. The interior design is sophisticated, coherent, functional, and visually exceptional.
6. All three visualization modes are implemented and operational.
7. All three navigation modes are implemented and operational.
8. The interactive floor plan demonstrates the relationship between the original plan and the resulting model.
9. Every mandatory environmental interaction is implemented and verified.
10. Every navigable room is accessible.
11. The automated cinematic walkthrough is operational.
12. Each visualization mode receives an independent visual quality score of at least 9.0 out of 10, with no individual criterion below 8.0.
13. The target performance requirements are measured and satisfied on the specified hardware.
14. The application runs in the browser without external runtime dependencies.
15. All four independent verification gates pass.
16. No unresolved defect above minor severity remains.
17. All required deliverables are complete.
18. Every mandatory requirement is associated with concrete verification evidence.

Do not declare the mission complete simply because implementation has ended.

Implementation completion and mission completion are different states.

If any mandatory acceptance criterion cannot be satisfied or verified, explicitly declare the mission incomplete.

In that case, provide:

- The current working implementation.
- The requirements already satisfied.
- The requirements not yet satisfied or verified.
- The supporting evidence.
- The specific blockers.
- The attempted remediation strategies.
- The remaining work required to achieve acceptance.

Do not conceal limitations behind optimistic language.

# DELIVERABLES

Deliver a complete, organized, reproducible project containing the following artifacts.

## 1. Browser application

A fully functional, production-quality browser application containing the complete interactive apartment experience.

Include a clearly identifiable entry point and a straightforward launch procedure.

## 2. Complete source code

All application source code, configuration files, build scripts, and relevant development resources.

The source code must be organized, maintainable, and sufficiently documented.

## 3. Canonical architectural model

A structured, machine-readable representation of the apartment geometry, independent of the final rendering engine.

Include the coordinate system, units, architectural elements, room topology, and relevant metadata.

## 4. Intermediate low-fidelity model

The architectural whitebox or equivalent intermediate model used to validate geometric correctness.

Include the generated orthographic projections and relevant comparison images.

## 5. Auxiliary tools

All custom C++, Python, or other tools developed during execution.

Include source code, build instructions, execution instructions, and descriptions of their purpose.

## 6. Interior design document

Document:

- Artistic concept.
- Material palette.
- Furniture strategy.
- Lighting strategy.
- Room-specific design decisions.
- Visual identity of each visualization mode.
- Rationale behind significant aesthetic decisions.

## 7. Architectural assumptions register

Document all significant inferred or ambiguous information.

For each assumption, identify:

- The missing or ambiguous information.
- The adopted interpretation.
- The rationale.
- The supporting evidence, if available.
- The potential impact on architectural fidelity.

## 8. Architectural fidelity report

Include:

- Original floor plan.
- Generated floor plan.
- Aligned overlay comparisons.
- Room-by-room comparisons.
- Dimensional comparison tables.
- Relative dimensional deviations.
- Relevant cross-sections.
- Architectural auditor's final report.

## 9. Rendered image gallery

Provide high-resolution images of every room in all three visualization modes.

Include:

- Multiple perspectives.
- Architectural model views.
- Daytime and nighttime lighting.
- Material and furniture detail views.
- Floor plan comparison views.

These images must be captured from the actual implemented application.

## 10. Demonstration video

Provide a high-quality recording of the automated cinematic walkthrough.

Also include a recording demonstrating:

- Navigation modes.
- Visualization mode switching.
- Floor plan correspondence.
- Environmental interactions.
- Furnished and unfurnished configurations.
- Architectural cutaway views.

All footage must originate from the actual implemented application.

## 11. Performance report

Include:

- Hardware and software configuration.
- Browser version.
- Rendering settings.
- Benchmark methodology.
- Raw benchmark data.
- Frame-time distributions.
- Performance summaries.
- Memory measurements.
- Loading measurements.
- Distribution size.
- Identified performance limitations.

Clearly label any results that have not been measured on the target hardware.

## 12. Independent verification reports

Provide the original reports from all four independent evaluators.

Include:

- Initial findings.
- Defect severity classifications.
- Supporting evidence.
- Remediation history.
- Reassessment results.
- Final acceptance decisions.

## 13. Automated verification suite

Provide all automated tests, benchmark scripts, scripted camera paths, geometric comparison tools, and instructions necessary to reproduce verification.

## 14. Asset inventory

Provide a complete inventory of external and generated assets.

For external assets, document:

- Source.
- License.
- Attribution requirements.
- Distribution permissions.
- Modifications performed.

## 15. Requirements traceability matrix

For every mandatory requirement, identify:

- Requirement identifier.
- Implementation location.
- Acceptance criterion.
- Verification method.
- Supporting evidence.
- Current verification status.

## 16. README

Provide concise, complete instructions covering:

- Prerequisites.
- Build procedure.
- Application launch.
- Navigation controls.
- Visualization modes.
- Interactive features.
- Benchmark execution.
- Verification reproduction.
- Project structure.
- Known limitations.

## 17. Final mission report

Provide a concise executive summary containing:

- Final mission status: COMPLETE or INCOMPLETE.
- Application entry point.
- Total distribution size.
- Architectural fidelity results.
- Visual quality scores for each visualization mode.
- Performance results.
- Independent verification gate results.
- Outstanding defects.
- Unverified requirements.
- Known limitations.
- Links or paths to all supporting deliverables.

The final mission report must be factual, evidence-based, and consistent with the actual verification results.

**Build something exceptional. Then prove that it is exceptional.**