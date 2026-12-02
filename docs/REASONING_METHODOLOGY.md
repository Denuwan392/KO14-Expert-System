# Reasoning methodology

A task establishes a goal. CLIPS seed facts select initial evidence, and explicit reported values activate dependency facts through STR-EVIDENCE-DEPENDENCY. QST-TASK-EVIDENCE produces relevant prompts. Root questions have presentation priority 60; dependencies have 75; conflicting reports retain priority 90. Native salience governs execution; output priority governs which derived question the UI displays first.

Surface cover rules keep two explanations possible with incomplete evidence. An explicit negative report produces contradicting-evidence. Fresh environments recalculate dependent findings after revision. Unknown reports are deferred, and no means a negative report. A supplied quality comparison suppresses unrelated completeness questions for that quality goal.

The queue can end with deferred evidence or unresolved interpretations. The result includes a stopping reason and evidence-status breakdown. Finishing with available evidence explicitly defers currently selected questions and preserves uncertainty. Native agenda, actual fired rules, premises and produced IDs remain inspectable.

The strategy can stop with an explicit evidence-limited recommendation when no substantive hypothesis or classification exists. The stopping text distinguishes this outcome from a goal addressed within its evidence limits. Conflicting reports are tracked separately from negative reports and unavailable records. There is no statistical confidence calculation, information-gain model, unsupported causal repair conclusion or safe-for-use certification. The relevance policy is executable in CLIPS; Python projects states and preserves deferral without choosing scientific diagnoses.
