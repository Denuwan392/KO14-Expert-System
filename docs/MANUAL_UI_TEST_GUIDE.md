# Manual UI test guide

Use a temporary development database and start the backend and Vite frontend using the README commands. Use English initially. Browser evidence and machine-readable results are under screenshots/consolidation.

## Guided differentiation

1. Open Expert Consultation from the sidebar, or #/app/technical.
2. On Surface Engineering and Maintenance select Investigate.
3. Leave Guided selected and Initial evidence at unset. Choose Start investigation.
4. The initial question is Corrosion? Supply an existing record or answer unknown. Answer yes.
5. Abrasion becomes relevant, and corrosion_possible and abrasion_possible remain possible.
6. Answer no to the abrasion question. Abrasion possible becomes Contradicted. The native trace contains SUR-COVER-ABRASION and SUR-CONTRADICT-ABRASION, with STR-EVIDENCE-DEPENDENCY and QST-TASK-EVIDENCE explaining the question. SCI-002 supports the corrosion concept; SYS-001 supplies the differentiation policy.
7. Choose Revise evidence / Advanced. Change Abrasion to yes. The contradicted state is recalculated. SUR-DIFFERENTIATE applies only when both symptoms are actually reported.
8. Open Reasoning and Academic View. Compare fired IDs, basis IDs and produced facts with the actual trace. Use Open Inference Laboratory for native memory playback.
9. Finish with available evidence defers selected unknown questions. Observations & Evidence lists deferred/unavailable evidence and unresolved interpretations separately.

Pass when question paths change with the reported evidence, the negative report changes the alternative state, and revision removes stale conclusions. A resolved question queue must not certify a mechanism or fitness for use.

## Six domain and layout checks

Repeat Investigate → Start investigation for each of the six cards. Materials starts with documentation, Indigenous Technology with a published source, Heat-Treatment with microstructure, Testing with a hardness result, Surface with corrosion and Failure with a crack. Advanced is available before starting and through Revise evidence / Advanced. Testing's Investigation objective offers Compare a documented requirement.

Test the grid at 1440×900, 1280×800, 1024×768, 768×1024 and 390×844. Compare screenshots after-1440.png, after-1280.png, after-1024.png, after-768.png and after-390.png. Pass when all six cards are present, actions align, text wraps and no horizontal overflow occurs. Use Tab to move focus. Enable reduced motion in browser emulation or operating-system settings.

## Historical and implement tasks

In Indigenous Blacksmithing Technology choose Investigate, expand Historical classification, enter Historical term de-keti, select Crop kurakkan and Relative size smaller, then Classify historical term. The result includes kurakkan_form from HIS-KURAKKAN-FORM and SL-005. It provides historical interpretation, not contemporary operational certification.

Surface and Failure task setup offer Assess an existing implement. The existing Guided/Advanced implement form, saved sessions, explanation reports and Inference Laboratory remain available. For a mammoty with deformation yes and persistent yes, the report supports permanent_set and contradicts elastic_response through the recorded evidence-update rules.

## Demonstrations and shared tools

Open Evaluation & Demo. Expand Material identification under Technical demonstrations · Synthetic data and choose Launch synthetic scenario. Inputs, expected rules, alternatives, source references and pass criteria come from the released CLIPS evaluation. The created session has synthetic-demo scope.

Open Knowledge Repository and use Search knowledge records. Open Rule Explorer and search QST-TASK-EVIDENCE. Open Sources & Evidence for SCI-002. Open Knowledge Acquisition, enter an unsupported superiority claim in Knowledge Statement and start analysis. It must remain a draft with clarification findings. Complete reviewable candidates using the existing professor demonstration instructions and synthetic fixture in backend/knowledge_base/candidates/synthetic.json.

Open Knowledge Review. Enter the server's configured key in Administrator Key and select Set Session Key. Approve/reject and rollback tests must use an isolated database. Use the existing PROFESSOR_DEMO.md lifecycle and backend test_reviewed_technical_extension_is_pinned_and_rollbackable for exact canonical candidate data. No production user key is supplied in this guide.

## Language, themes, export and print

Use Language in the sidebar to switch Sinhala/English. Domain cards display one language at a time. Sinhala scientific prose and some advanced labels remain translation gaps. Use Theme to switch light/dark and confirm status labels remain readable.

For a saved implement consultation, open its explanation report. Toggle User View and Expert / Academic View. Export JSON must retain the original evidence and trace. Print / Save PDF must preserve uncertainty and omit technical data unless the appendix is selected. Browser verification generated a PDF and downloaded JSON into temporary files.

## Actual verification evidence

The browser tour exercised the six domains, both modes, historical classification, surface revision, deferred completion, native technical Laboratory, landing/dashboard/shared-tool routes, synthetic launch, language/theme changes, reduced-motion/keyboard operation, JSON download and PDF output. The browser-results.json file records completed checks, console errors and failed requests. The automated suite additionally exercises approvals, rejection, rollback, invalid input and archived replay. The expanded tour completes a synthetic acquisition and approval/rollback workflow. Opening other shared-tool pages is distinct from testing every administrative variant.


## Exact synthetic acquisition and activation walkthrough

Run this only on an isolated development database with KO14_ADMIN_KEY configured. The browser runner uses its own disposable database and browser-test key; that key is not an application default.

1. Sidebar **Knowledge Acquisition** → **Knowledge Statement**: `Synthetic example: request a material record for a worn mammoty with undocumented history.` Set **Scope** to `synthetic-demo`. Select **Analyze Statement in CLIPS**. Missing-field questions are expected at this point.
2. In the structured editor set **Source ID** `DEMO-001`, **Section** `Synthetic professor exercise, step 3`, **Tool** `mammoty`, **Conclusion Action** `request_material_record`. Leave **Template Category** at the evidence-request template and **Knowledge module** at **Shared implement knowledge**.
3. Set **Terminology** `Wear means a visibly changed working profile.`, **Alternatives** `The original profile may have differed.`, **Differentiation** `Compare an earlier dated image.`, **Exceptions (Narrative)** `Applies only to a reported worn profile and an undocumented history.`
4. Under **Conditions & Unless Predicates**, set **Condition wear** to `Cond: yes` and **Condition history_known** to `Cond: no`. Leave other predicates empty. Check **Confirm structured interpretation reflects cited source.**
5. Select **Save Draft & Check Completeness**. Expect **No completeness or validation issues detected.** This establishes software eligibility, not scientific validation. Select **Submit for Review**. Expect **Submitted for Review**.
6. Sidebar **Knowledge Review** → **Administrator Key**: enter the key configured on this isolated server → **Set Session Key**. On the submitted candidate select **Approve & Activate**. In **Reviewer reason** enter `Synthetic browser acceptance exercise only`, then **Approve & Activate** in the confirmation dialog. Expect **Review queue is empty** and a new knowledge version. The generated rule is `EXT-<candidate id>` and its source is DEMO-001.
7. Select **Rollback to v1** on a fresh baseline database. Enter **Reviewer reason** `Restore isolated browser baseline` and confirm **Rollback to v1**. Expect a new version rather than deletion of the approved version. The successful browser tour showed **Knowledge Version History (3)**. Existing saved consultations retain their pinned behavior; executable API regression `test_reviewed_technical_extension_is_pinned_and_rollbackable` checks the actual extension firing before and after rollback.

Pass when publication requires confirmation and review, the queue/version updates match the decision and rollback appends history. A statement alone becoming executable is a failure. The UI scenario is synthetic, and DEMO-001 must not publish a normal-scope operational claim. `test_irrelevant_evidence_and_unverified_claim_cannot_publish` separately verifies that an unsupported superiority claim remains blocked.

## Professor sequence (approximately five minutes)

Show the compact domain grid. Demonstrate Surface yes/no differentiation and revision. Open Reasoning in Academic View, then the native Laboratory. Show the Indigenous historical classification. Launch a synthetic example from Evaluation & Demo. Finally inspect a reviewed candidate and version history, referring to the isolated walkthrough above. Use MANUAL_TEST_CASES.md for the 17 exact evidence scenarios and the numerical interval comparison; those cases are generated from actual released rule results.

For each domain's complete expected questions, findings, fired productions and source references, use the matching generated case in MANUAL_TEST_CASES.md. For instance the material family case records the MAT-CAST-IRON-CONTEXT → MAT-GREY_IRON_CANDIDATE → MAT-FLAKE-TOUGHNESS chain; the thermal case records HT-MARTENSITIC-CONTEXT → HT-TEMPERING-EFFECTS → HT-ALLOY-EVIDENCE. These are interpretations of supplied reports, not verified material identifications or processing instructions.
