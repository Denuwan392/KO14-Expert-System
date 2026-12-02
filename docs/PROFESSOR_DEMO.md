# Professor demonstration

Run these commands in `backend` after the frozen installation. Use a fresh local database to start with version 1. The synthetic CLI demonstration always creates its own database.

1. **Inspect the evidence.** Run `uv run python -m scripts.cli sources`. Open indigenous/records.json under knowledge_base. Find INDIGENOUS-006 and its reference to Coomaraswamy’s account of agricultural implements. Compare the author’s description with the project’s tool-context production DIA-CLASS-MAMMOTY. Historical records inform vocabulary and scope.

2. **Consult on a mammoty.** Run `uv run python -m scripts.cli consult`. Enter `mammoty`, `no` for a visible crack, `yes` for repeated shape changes, `yes` for persistence, and `done`. The JSON should show supported permanent set and contradicted elastic response. The recommendation requests inspection. Copy the consultation ID and run `uv run python -m scripts.cli trace ID`. Each entry reports a firing and the agenda immediately before that firing.

3. **Show differentiation in Swagger.** Start the server and visit `/docs`. POST `{"tool":"mammoty","observations":{"deformation":"yes"}}` to `/api/v1/consultations`. The two shape-change explanations initially have state `possible`. GET the consultation’s questions, then POST `{"observations":{"persistent":"no"}}` to its answers endpoint. The revised report supports elastic recovery. Open the source and CLIPS code using its source and rule identifiers. In the first trace, DIA-QUALITY-001 can appear on the agenda and disappear once a hypothesis exists. Check the fired column to demonstrate the difference.

4. **Acquire and review an extension.** Run `uv run python -m scripts.cli demo`. It starts with an undocumented-history/worn-mammoty case lacking the demo's material-record request. A text-only statement triggers completeness questions. The script applies the structured interpretation in `knowledge_base/candidates/synthetic.json`, submits it, simulates local review, runs activation regressions, and repeats the case. The new EXT rule fires on version 2. The final line verifies rollback. The script labels this exercise synthetic.

5. **Repeat the review through HTTP.** Set the server admin key before startup and use Swagger Authorize. POST `{"statement":"Synthetic exercise","scope":"synthetic-demo"}` to acquisitions. Inspect questions, POST the full synthetic.json to its answers route, submit, open the review queue and approve with `{"reason":"Reviewed for the synthetic class exercise"}`. Use a new consultation with `{"tool":"mammoty","scope":"synthetic-demo","observations":{"wear":"yes","history_known":"no"}}`. Find the EXT firing and its generated .clp download in the rule detail. Repeat in normal scope to verify isolation. POST a reason to the rollback route for version 1. Open a new synthetic consultation. The previous consultation retains its stored result and its pinned version.

6. **Inspect implementation and reproduce validation.** Run `uv run python -m scripts.export`, open RULE_CATALOG.md, then run `uv run pytest -q`. The rule coverage test asks CLIPS which productions actually fired. The catalog consistency test compares the loaded native rule names with the catalog. See EVALUATION.md for the distinction between software behavior and domain validation.



## Phase 2 enhancement

Synthetic Phase 2 demonstrations, from backend:

1. POST /api/v1/classifications with {"term":"de-keti"}. Inspect HIS-SICKLE, missing crop and size questions, and SL-005 provenance. Repeat with crop kurakkan and size smaller. HIS-KURAKKAN-FORM fires after the sickle hypothesis.
2. Create a mammoty case with handle_curve yes. Two profile alternatives remain possible. Supply prior_profile_same yes and inspect the contradiction event for changed_handle_profile. Revise the answer to no and inspect the recalculated state.
3. Create a mammoty case with crack yes. QST-MAMMOTY-BLADE uses the documented component vocabulary. Answer blade_affected unknown twice. The prompt remains deferred.
4. Use pytest tests/rules/test_phase2.py to inspect equivalent predicates, compatible requests, overlap and subsumption. Use tests/integration/test_phase2.py for source review, activation, pinned sessions and rollback.
5. Run python -m scripts.cli demo for the original isolated acquisition lifecycle. All inputs in these exercises are synthetic.


<!-- phase3-generated -->
Open #/app/technical. In Surface Engineering and Maintenance choose Investigate, then Start investigation. Answer yes to Corrosion and no to Abrasion. Inspect the contradicted alternative; revise Abrasion to yes through Revise evidence / Advanced and compare the native trace. Synthetic examples are under Evaluation & Demo. In Metallurgical Testing and Quality Assessment choose Investigate, then Compare a documented requirement in Investigation objective, then Start investigation and expand Advanced: existing laboratory result and requirement. Enter the synthetic HRC example in MANUAL_TEST_CASES.md. Explore the Indigenous glossary term pana povanawa. Open Academic View to inspect native premises. Run pytest tests/integration/test_technical.py for all task and acquisition production coverage.
