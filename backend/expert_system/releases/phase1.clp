(deftemplate consultation
  (slot activity (type STRING))
  (slot tool (type STRING))
  (slot scope (type STRING)))

(deftemplate observation
  (slot key (type STRING))
  (slot value (type STRING)))

(deftemplate unknown
  (slot key (type STRING)))

(deftemplate knowledge-candidate
  (slot tool (type STRING))
  (slot signature (type STRING))
  (slot action (type STRING))
  (slot scope (type STRING)))

(deftemplate known-rule
  (slot tool (type STRING))
  (slot signature (type STRING))
  (slot action (type STRING))
  (slot scope (type STRING)))

(deftemplate field
  (slot key (type STRING))
  (slot value (type STRING)))

(deftemplate rule-provenance
  (slot rule (type STRING))
  (slot source (type STRING)))

(deftemplate hypothesis
  (slot code (type STRING))
  (slot text (type STRING))
  (slot rule (type STRING))
  (multislot evidence (type STRING))
  (slot state (type STRING) (default "insufficient evidence"))
  (slot priority (type INTEGER) (default 0)))

(deftemplate question
  (slot code (type STRING))
  (slot text (type STRING))
  (slot rule (type STRING))
  (multislot evidence (type STRING))
  (slot state (type STRING) (default "insufficient evidence"))
  (slot priority (type INTEGER) (default 0)))

(deftemplate recommendation
  (slot code (type STRING))
  (slot text (type STRING))
  (slot rule (type STRING))
  (multislot evidence (type STRING))
  (slot state (type STRING) (default "insufficient evidence"))
  (slot priority (type INTEGER) (default 0)))

(deftemplate validation-finding
  (slot code (type STRING))
  (slot text (type STRING))
  (slot rule (type STRING))
  (multislot evidence (type STRING))
  (slot state (type STRING) (default "insufficient evidence"))
  (slot priority (type INTEGER) (default 0)))

(deftemplate explanation-event
  (slot code (type STRING))
  (slot text (type STRING))
  (slot rule (type STRING))
  (multislot evidence (type STRING))
  (slot state (type STRING) (default "insufficient evidence"))
  (slot priority (type INTEGER) (default 0)))

(deftemplate supporting-evidence
  (slot code (type STRING))
  (slot text (type STRING))
  (slot rule (type STRING))
  (multislot evidence (type STRING))
  (slot state (type STRING) (default "insufficient evidence"))
  (slot priority (type INTEGER) (default 0)))

(deftemplate contradicting-evidence
  (slot code (type STRING))
  (slot text (type STRING))
  (slot rule (type STRING))
  (multislot evidence (type STRING))
  (slot state (type STRING) (default "insufficient evidence"))
  (slot priority (type INTEGER) (default 0)))

(deftemplate eligible-source (slot scope (type STRING)) (slot id (type STRING)))
(deftemplate vague-term (slot term (type STRING)))

(deffacts provenance
  (rule-provenance (rule "DIA-DEFORM-001") (source "SCI-003"))
  (rule-provenance (rule "DIA-RECOVERY-001") (source "SCI-003"))
  (rule-provenance (rule "DIA-CRACK-001") (source "SYS-001"))
  (rule-provenance (rule "DIA-CORROSION-001") (source "SYS-001"))
  (rule-provenance (rule "DIA-RUST-001") (source "SCI-002"))
  (rule-provenance (rule "DIA-WEAR-001") (source "SYS-001"))
  (rule-provenance (rule "DIA-HISTORY-001") (source "SYS-001"))
  (rule-provenance (rule "DIA-PERMANENT-SET-YES") (source "SCI-003"))
  (rule-provenance (rule "DIA-ELASTIC-RESPONSE-YES") (source "SCI-003"))
  (rule-provenance (rule "DIA-ELASTIC-RESPONSE-NO") (source "SCI-003"))
  (rule-provenance (rule "DIA-PERMANENT-SET-NO") (source "SCI-003"))
  (rule-provenance (rule "QST-CRACK-001") (source "SYS-001"))
  (rule-provenance (rule "QST-USE-KNOWN-001") (source "SYS-001"))
  (rule-provenance (rule "QST-MATERIAL-KNOWN-001") (source "SYS-001"))
  (rule-provenance (rule "QST-DEFORMATION-001") (source "SYS-001"))
  (rule-provenance (rule "QST-CORROSION-001") (source "SYS-001"))
  (rule-provenance (rule "QST-WEAR-001") (source "SYS-001"))
  (rule-provenance (rule "QST-PERSISTENT-001") (source "SYS-001"))
  (rule-provenance (rule "QST-PRIOR-DAMAGE-001") (source "SYS-001"))
  (rule-provenance (rule "QST-MOISTURE-001") (source "SYS-001"))
  (rule-provenance (rule "QST-FERROUS-001") (source "SYS-001"))
  (rule-provenance (rule "QST-HISTORY-KNOWN-001") (source "SYS-001"))
  (rule-provenance (rule "QST-CONFLICT-001") (source "SYS-001"))
  (rule-provenance (rule "DIA-REVIEW-CRACK") (source "SYS-001"))
  (rule-provenance (rule "DIA-REVIEW-DEFORMATION") (source "SYS-001"))
  (rule-provenance (rule "DIA-REVIEW-WEAR") (source "SYS-001"))
  (rule-provenance (rule "DIA-REVIEW-MATERIAL-KNOWN") (source "SYS-001"))
  (rule-provenance (rule "DIA-QUALITY-001") (source "SYS-001"))
  (rule-provenance (rule "ACQ-MISSING-CONDITIONS") (source "SYS-001"))
  (rule-provenance (rule "ACQ-MISSING-CONCLUSION") (source "SYS-001"))
  (rule-provenance (rule "ACQ-MISSING-SOURCE-ID") (source "SYS-001"))
  (rule-provenance (rule "ACQ-MISSING-SECTION") (source "SYS-001"))
  (rule-provenance (rule "ACQ-MISSING-TERMINOLOGY") (source "SYS-001"))
  (rule-provenance (rule "ACQ-MISSING-ALTERNATIVES") (source "SYS-001"))
  (rule-provenance (rule "ACQ-MISSING-DIFFERENTIATION") (source "SYS-001"))
  (rule-provenance (rule "ACQ-MISSING-TOOL") (source "SYS-001"))
  (rule-provenance (rule "ACQ-MISSING-EXCEPTIONS") (source "SYS-001"))
  (rule-provenance (rule "ACQ-MISSING-CONFIRMED") (source "SYS-001"))
  (rule-provenance (rule "VAL-CONFIDENCE") (source "SYS-001"))
  (rule-provenance (rule "VAL-SOURCE") (source "SYS-001"))
  (rule-provenance (rule "VAL-TERMINOLOGY") (source "SYS-001"))
  (rule-provenance (rule "VAL-DUPLICATE") (source "SYS-001"))
  (rule-provenance (rule "VAL-CONTRADICTION") (source "SYS-001"))
  (rule-provenance (rule "EXP-EVIDENCE-001") (source "SYS-001"))
  (rule-provenance (rule "DIA-CLASS-MAMMOTY") (source "SL-005"))
  (rule-provenance (rule "DIA-CLASS-HOE") (source "SYS-001"))
  (rule-provenance (rule "DIA-CLASS-TROWEL") (source "SYS-001"))
  (rule-provenance (rule "VAL-ABSOLUTE-CLAIM") (source "SYS-001")))

(deffacts review-vocabulary
  (eligible-source (scope "normal") (id "SCI-002"))
  (eligible-source (scope "normal") (id "SCI-003"))
  (eligible-source (scope "synthetic-demo") (id "DEMO-001"))
  (vague-term (term "good"))
  (vague-term (term "bad"))
  (vague-term (term "weak"))
  (vague-term (term "strong"))
  (vague-term (term "hard"))
  (vague-term (term "soft")))

; Purpose: Repeated bending may include a permanent change of shape.
; Conditions: (consultation) (observation (key "deformation") (value "yes"))
; Consequence: record hypothesis permanent_set.
; Source/method: SCI-003
; Scope: Preliminary assessment of ordinary hand implements.
(defrule DIA-DEFORM-001
  (declare (salience 30))
  (consultation)
  (observation (key "deformation") (value "yes"))
  =>
  (assert (hypothesis
      (code "permanent_set")
      (text "Repeated bending may include a permanent change of shape.")
      (rule "DIA-DEFORM-001")
      (evidence "deformation=yes")
      (state "possible")
      (priority 30))))

; Purpose: A temporary change under load is another explanation for apparent bending.
; Conditions: (consultation) (observation (key "deformation") (value "yes"))
; Consequence: record hypothesis elastic_response.
; Source/method: SCI-003
; Scope: Preliminary assessment of ordinary hand implements.
(defrule DIA-RECOVERY-001
  (declare (salience 30))
  (consultation)
  (observation (key "deformation") (value "yes"))
  =>
  (assert (hypothesis
      (code "elastic_response")
      (text "A temporary change under load is another explanation for apparent bending.")
      (rule "DIA-RECOVERY-001")
      (evidence "deformation=yes")
      (state "possible")
      (priority 30))))

; Purpose: The reported crack warrants assessment of its extent.
; Conditions: (consultation) (observation (key "crack") (value "yes"))
; Consequence: record hypothesis visible_discontinuity.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule DIA-CRACK-001
  (declare (salience 30))
  (consultation)
  (observation (key "crack") (value "yes"))
  =>
  (assert (hypothesis
      (code "visible_discontinuity")
      (text "The reported crack warrants assessment of its extent.")
      (rule "DIA-CRACK-001")
      (evidence "crack=yes")
      (state "supported")
      (priority 30))))

; Purpose: Surface deterioration has been reported. Its depth remains unresolved.
; Conditions: (consultation) (observation (key "corrosion") (value "yes"))
; Consequence: record hypothesis surface_deterioration.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule DIA-CORROSION-001
  (declare (salience 30))
  (consultation)
  (observation (key "corrosion") (value "yes"))
  =>
  (assert (hypothesis
      (code "surface_deterioration")
      (text "Surface deterioration has been reported. Its depth remains unresolved.")
      (rule "DIA-CORROSION-001")
      (evidence "corrosion=yes")
      (state "supported")
      (priority 30))))

; Purpose: Moisture exposure and a reported ferrous material are consistent with rust.
; Conditions: (consultation) (observation (key "corrosion") (value "yes")) (observation (key "ferrous") (value "yes")) (observation (key "moisture") (value "yes"))
; Consequence: record hypothesis iron_corrosion.
; Source/method: SCI-002
; Scope: Preliminary assessment of ordinary hand implements.
(defrule DIA-RUST-001
  (declare (salience 30))
  (consultation)
  (observation (key "corrosion") (value "yes"))
  (observation (key "ferrous") (value "yes"))
  (observation (key "moisture") (value "yes"))
  =>
  (assert (hypothesis
      (code "iron_corrosion")
      (text "Moisture exposure and a reported ferrous material are consistent with rust.")
      (rule "DIA-RUST-001")
      (evidence "corrosion=yes" "ferrous=yes" "moisture=yes")
      (state "possible")
      (priority 30))))

; Purpose: The reported wear suggests a change in the working profile.
; Conditions: (consultation) (observation (key "wear") (value "yes"))
; Consequence: record hypothesis profile_loss.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule DIA-WEAR-001
  (declare (salience 30))
  (consultation)
  (observation (key "wear") (value "yes"))
  =>
  (assert (hypothesis
      (code "profile_loss")
      (text "The reported wear suggests a change in the working profile.")
      (rule "DIA-WEAR-001")
      (evidence "wear=yes")
      (state "possible")
      (priority 30))))

; Purpose: Earlier damage may contribute to the reported shape change.
; Conditions: (consultation) (observation (key "prior_damage") (value "yes")) (observation (key "deformation") (value "yes"))
; Consequence: record hypothesis preexisting_damage.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule DIA-HISTORY-001
  (declare (salience 30))
  (consultation)
  (observation (key "prior_damage") (value "yes"))
  (observation (key "deformation") (value "yes"))
  =>
  (assert (hypothesis
      (code "preexisting_damage")
      (text "Earlier damage may contribute to the reported shape change.")
      (rule "DIA-HISTORY-001")
      (evidence "prior_damage=yes" "deformation=yes")
      (state "possible")
      (priority 30))))

; Purpose: Reported persistence after unloading is yes.
; Conditions: (hypothesis (code "permanent_set")) (observation (key "persistent") (value "yes"))
; Consequence: record supporting-evidence permanent_set.
; Source/method: SCI-003
; Scope: Preliminary assessment of ordinary hand implements.
(defrule DIA-PERMANENT-SET-YES
  (declare (salience 25))
  (hypothesis (code "permanent_set"))
  (observation (key "persistent") (value "yes"))
  =>
  (assert (supporting-evidence
      (code "permanent_set")
      (text "Reported persistence after unloading is yes.")
      (rule "DIA-PERMANENT-SET-YES")
      (evidence "deformation=yes" "persistent=yes")
      (state "supported")
      (priority 25))))

; Purpose: Reported persistence after unloading is yes.
; Conditions: (hypothesis (code "elastic_response")) (observation (key "persistent") (value "yes"))
; Consequence: record contradicting-evidence elastic_response.
; Source/method: SCI-003
; Scope: Preliminary assessment of ordinary hand implements.
(defrule DIA-ELASTIC-RESPONSE-YES
  (declare (salience 25))
  (hypothesis (code "elastic_response"))
  (observation (key "persistent") (value "yes"))
  =>
  (assert (contradicting-evidence
      (code "elastic_response")
      (text "Reported persistence after unloading is yes.")
      (rule "DIA-ELASTIC-RESPONSE-YES")
      (evidence "deformation=yes" "persistent=yes")
      (state "contradicted")
      (priority 25))))

; Purpose: Reported persistence after unloading is no.
; Conditions: (hypothesis (code "elastic_response")) (observation (key "persistent") (value "no"))
; Consequence: record supporting-evidence elastic_response.
; Source/method: SCI-003
; Scope: Preliminary assessment of ordinary hand implements.
(defrule DIA-ELASTIC-RESPONSE-NO
  (declare (salience 25))
  (hypothesis (code "elastic_response"))
  (observation (key "persistent") (value "no"))
  =>
  (assert (supporting-evidence
      (code "elastic_response")
      (text "Reported persistence after unloading is no.")
      (rule "DIA-ELASTIC-RESPONSE-NO")
      (evidence "deformation=yes" "persistent=no")
      (state "supported")
      (priority 25))))

; Purpose: Reported persistence after unloading is no.
; Conditions: (hypothesis (code "permanent_set")) (observation (key "persistent") (value "no"))
; Consequence: record contradicting-evidence permanent_set.
; Source/method: SCI-003
; Scope: Preliminary assessment of ordinary hand implements.
(defrule DIA-PERMANENT-SET-NO
  (declare (salience 25))
  (hypothesis (code "permanent_set"))
  (observation (key "persistent") (value "no"))
  =>
  (assert (contradicting-evidence
      (code "permanent_set")
      (text "Reported persistence after unloading is no.")
      (rule "DIA-PERMANENT-SET-NO")
      (evidence "deformation=yes" "persistent=no")
      (state "contradicted")
      (priority 25))))

; Purpose: Withhold use pending professional inspection of the reported crack.
; Conditions: (consultation) (observation (key "crack") (value "yes"))
; Consequence: record recommendation review_crack.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule DIA-REVIEW-CRACK
  (declare (salience 100))
  (consultation)
  (observation (key "crack") (value "yes"))
  =>
  (assert (recommendation
      (code "review_crack")
      (text "Withhold use pending professional inspection of the reported crack.")
      (rule "DIA-REVIEW-CRACK")
      (evidence "crack=yes")
      (state "insufficient evidence")
      (priority 100))))

; Purpose: Refer repeated bending for inspection before any repair decision.
; Conditions: (consultation) (observation (key "deformation") (value "yes"))
; Consequence: record recommendation review_deformation.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule DIA-REVIEW-DEFORMATION
  (declare (salience 75))
  (consultation)
  (observation (key "deformation") (value "yes"))
  =>
  (assert (recommendation
      (code "review_deformation")
      (text "Refer repeated bending for inspection before any repair decision.")
      (rule "DIA-REVIEW-DEFORMATION")
      (evidence "deformation=yes")
      (state "insufficient evidence")
      (priority 75))))

; Purpose: Document the worn profile for a comparative quality assessment.
; Conditions: (consultation) (observation (key "wear") (value "yes"))
; Consequence: record recommendation review_wear.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule DIA-REVIEW-WEAR
  (declare (salience 40))
  (consultation)
  (observation (key "wear") (value "yes"))
  =>
  (assert (recommendation
      (code "review_wear")
      (text "Document the worn profile for a comparative quality assessment.")
      (rule "DIA-REVIEW-WEAR")
      (evidence "wear=yes")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: Seek a provenance record before drawing material-specific conclusions.
; Conditions: (consultation) (observation (key "material_known") (value "no"))
; Consequence: record recommendation review_material_known.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule DIA-REVIEW-MATERIAL-KNOWN
  (declare (salience 45))
  (consultation)
  (observation (key "material_known") (value "no"))
  =>
  (assert (recommendation
      (code "review_material_known")
      (text "Seek a provenance record before drawing material-specific conclusions.")
      (rule "DIA-REVIEW-MATERIAL-KNOWN")
      (evidence "material_known=no")
      (state "insufficient evidence")
      (priority 45))))

; Purpose: Available reports provide insufficient evidence for a condition assessment.
; Conditions: (consultation) (not (hypothesis))
; Consequence: record recommendation limited_assessment.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule DIA-QUALITY-001
  (declare (salience -10))
  (consultation)
  (not (hypothesis))
  =>
  (assert (recommendation
      (code "limited_assessment")
      (text "Available reports provide insufficient evidence for a condition assessment.")
      (rule "DIA-QUALITY-001")
      (evidence )
      (state "insufficient evidence")
      (priority -10))))

; Purpose: classify the reported implement.
; Conditions: (consultation (tool "mammoty"))
; Consequence: record context for preliminary assessment.
; Source/method: SL-005, chapter XI; project ontology.
; Scope: tool identity supplied by user.
(defrule DIA-CLASS-MAMMOTY
  (declare (salience 20))
  (consultation (tool "mammoty"))
  =>
  (assert (recommendation
      (code "tool_context")
      (text "The reported mammoty corresponds to udalu in Coomaraswamy’s agricultural implement account. Document the intended task for this specimen.")
      (rule "DIA-CLASS-MAMMOTY")
      (evidence "tool=mammoty")
      (state "supported")
      (priority 20))))

; Purpose: classify the reported implement.
; Conditions: (consultation (tool "hoe"))
; Consequence: record context for preliminary assessment.
; Source/method: SYS-001; project ontology.
; Scope: tool identity supplied by user.
(defrule DIA-CLASS-HOE
  (declare (salience 20))
  (consultation (tool "hoe"))
  =>
  (assert (recommendation
      (code "tool_context")
      (text "Record the hoe as an agricultural hand implement and document its working profile.")
      (rule "DIA-CLASS-HOE")
      (evidence "tool=hoe")
      (state "supported")
      (priority 20))))

; Purpose: classify the reported implement.
; Conditions: (consultation (tool "trowel"))
; Consequence: record context for preliminary assessment.
; Source/method: SYS-001; project ontology.
; Scope: tool identity supplied by user.
(defrule DIA-CLASS-TROWEL
  (declare (salience 20))
  (consultation (tool "trowel"))
  =>
  (assert (recommendation
      (code "tool_context")
      (text "Record the trowel as a hand implement and identify its intended task.")
      (rule "DIA-CLASS-TROWEL")
      (evidence "tool=trowel")
      (state "supported")
      (priority 20))))

; Purpose: Has a visible crack been reported?
; Conditions: (consultation) (unknown (key "crack"))
; Consequence: record question crack.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule QST-CRACK-001
  (declare (salience 90))
  (consultation)
  (unknown (key "crack"))
  =>
  (assert (question
      (code "crack")
      (text "Has a visible crack been reported?")
      (rule "QST-CRACK-001")
      (evidence "crack=unknown")
      (state "insufficient evidence")
      (priority 90))))

; Purpose: Is the implement’s intended use documented?
; Conditions: (consultation) (unknown (key "use_known"))
; Consequence: record question use_known.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule QST-USE-KNOWN-001
  (declare (salience 35))
  (consultation)
  (unknown (key "use_known"))
  =>
  (assert (question
      (code "use_known")
      (text "Is the implement’s intended use documented?")
      (rule "QST-USE-KNOWN-001")
      (evidence "use_known=unknown")
      (state "insufficient evidence")
      (priority 35))))

; Purpose: Is material identity supported by a record?
; Conditions: (consultation) (unknown (key "material_known"))
; Consequence: record question material_known.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule QST-MATERIAL-KNOWN-001
  (declare (salience 32))
  (consultation)
  (unknown (key "material_known"))
  =>
  (assert (question
      (code "material_known")
      (text "Is material identity supported by a record?")
      (rule "QST-MATERIAL-KNOWN-001")
      (evidence "material_known=unknown")
      (state "insufficient evidence")
      (priority 32))))

; Purpose: Has the implement repeatedly changed shape?
; Conditions: (consultation) (unknown (key "deformation"))
; Consequence: record question deformation.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule QST-DEFORMATION-001
  (declare (salience 40))
  (consultation)
  (unknown (key "deformation"))
  =>
  (assert (question
      (code "deformation")
      (text "Has the implement repeatedly changed shape?")
      (rule "QST-DEFORMATION-001")
      (evidence "deformation=unknown")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: Is surface corrosion visible?
; Conditions: (consultation) (unknown (key "corrosion"))
; Consequence: record question corrosion.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule QST-CORROSION-001
  (declare (salience 37))
  (consultation)
  (unknown (key "corrosion"))
  =>
  (assert (question
      (code "corrosion")
      (text "Is surface corrosion visible?")
      (rule "QST-CORROSION-001")
      (evidence "corrosion=unknown")
      (state "insufficient evidence")
      (priority 37))))

; Purpose: Has the working profile visibly worn?
; Conditions: (consultation) (unknown (key "wear"))
; Consequence: record question wear.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule QST-WEAR-001
  (declare (salience 36))
  (consultation)
  (unknown (key "wear"))
  =>
  (assert (question
      (code "wear")
      (text "Has the working profile visibly worn?")
      (rule "QST-WEAR-001")
      (evidence "wear=unknown")
      (state "insufficient evidence")
      (priority 36))))

; Purpose: From existing observations, did the shape change remain after unloading?
; Conditions: (consultation) (observation (key "deformation") (value "yes")) (unknown (key "persistent"))
; Consequence: record question persistent.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule QST-PERSISTENT-001
  (declare (salience 65))
  (consultation)
  (observation (key "deformation") (value "yes"))
  (unknown (key "persistent"))
  =>
  (assert (question
      (code "persistent")
      (text "From existing observations, did the shape change remain after unloading?")
      (rule "QST-PERSISTENT-001")
      (evidence "deformation=yes" "persistent=unknown")
      (state "insufficient evidence")
      (priority 65))))

; Purpose: Was there damage before the bending was noticed?
; Conditions: (consultation) (observation (key "deformation") (value "yes")) (unknown (key "prior_damage"))
; Consequence: record question prior_damage.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule QST-PRIOR-DAMAGE-001
  (declare (salience 62))
  (consultation)
  (observation (key "deformation") (value "yes"))
  (unknown (key "prior_damage"))
  =>
  (assert (question
      (code "prior_damage")
      (text "Was there damage before the bending was noticed?")
      (rule "QST-PRIOR-DAMAGE-001")
      (evidence "deformation=yes" "prior_damage=unknown")
      (state "insufficient evidence")
      (priority 62))))

; Purpose: Is there a history of damp exposure?
; Conditions: (consultation) (observation (key "corrosion") (value "yes")) (unknown (key "moisture"))
; Consequence: record question moisture.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule QST-MOISTURE-001
  (declare (salience 55))
  (consultation)
  (observation (key "corrosion") (value "yes"))
  (unknown (key "moisture"))
  =>
  (assert (question
      (code "moisture")
      (text "Is there a history of damp exposure?")
      (rule "QST-MOISTURE-001")
      (evidence "corrosion=yes" "moisture=unknown")
      (state "insufficient evidence")
      (priority 55))))

; Purpose: Does a material record identify iron or steel?
; Conditions: (consultation) (observation (key "corrosion") (value "yes")) (unknown (key "ferrous"))
; Consequence: record question ferrous.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule QST-FERROUS-001
  (declare (salience 56))
  (consultation)
  (observation (key "corrosion") (value "yes"))
  (unknown (key "ferrous"))
  =>
  (assert (question
      (code "ferrous")
      (text "Does a material record identify iron or steel?")
      (rule "QST-FERROUS-001")
      (evidence "corrosion=yes" "ferrous=unknown")
      (state "insufficient evidence")
      (priority 56))))

; Purpose: Is there a record of previous repairs or damage?
; Conditions: (consultation) (observation (key "crack") (value "yes")) (unknown (key "history_known"))
; Consequence: record question history_known.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule QST-HISTORY-KNOWN-001
  (declare (salience 60))
  (consultation)
  (observation (key "crack") (value "yes"))
  (unknown (key "history_known"))
  =>
  (assert (question
      (code "history_known")
      (text "Is there a record of previous repairs or damage?")
      (rule "QST-HISTORY-KNOWN-001")
      (evidence "crack=yes" "history_known=unknown")
      (state "insufficient evidence")
      (priority 60))))

; Purpose: Reconcile the conflicting reports for the indicated observation.
; Conditions: (consultation) (observation (key ?key) (value "conflicting"))
; Consequence: record question clarify_conflict.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule QST-CONFLICT-001
  (declare (salience 95))
  (consultation)
  (observation (key ?key) (value "conflicting"))
  =>
  (assert (question
      (code "clarify_conflict")
      (text "Reconcile the conflicting reports for the indicated observation.")
      (rule "QST-CONFLICT-001")
      (evidence ?key)
      (state "contradicted")
      (priority 95))))

; Purpose: Which observable condition must hold?
; Conditions: (knowledge-candidate) (field (key "conditions") (value "missing"))
; Consequence: record validation-finding conditions.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-CONDITIONS
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "conditions") (value "missing"))
  =>
  (assert (validation-finding
      (code "conditions")
      (text "Which observable condition must hold?")
      (rule "ACQ-MISSING-CONDITIONS")
      (evidence "conditions=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: Which supported evidence request should follow?
; Conditions: (knowledge-candidate) (field (key "conclusion") (value "missing"))
; Consequence: record validation-finding conclusion.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-CONCLUSION
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "conclusion") (value "missing"))
  =>
  (assert (validation-finding
      (code "conclusion")
      (text "Which supported evidence request should follow?")
      (rule "ACQ-MISSING-CONCLUSION")
      (evidence "conclusion=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: Which registered source supports this proposal?
; Conditions: (knowledge-candidate) (field (key "source_id") (value "missing"))
; Consequence: record validation-finding source_id.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-SOURCE-ID
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "source_id") (value "missing"))
  =>
  (assert (validation-finding
      (code "source_id")
      (text "Which registered source supports this proposal?")
      (rule "ACQ-MISSING-SOURCE-ID")
      (evidence "source_id=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: Which section or passage supports the statement?
; Conditions: (knowledge-candidate) (field (key "section") (value "missing"))
; Consequence: record validation-finding section.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-SECTION
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "section") (value "missing"))
  =>
  (assert (validation-finding
      (code "section")
      (text "Which section or passage supports the statement?")
      (rule "ACQ-MISSING-SECTION")
      (evidence "section=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: How are the terms defined in observable language?
; Conditions: (knowledge-candidate) (field (key "terminology") (value "missing"))
; Consequence: record validation-finding terminology.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-TERMINOLOGY
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "terminology") (value "missing"))
  =>
  (assert (validation-finding
      (code "terminology")
      (text "How are the terms defined in observable language?")
      (rule "ACQ-MISSING-TERMINOLOGY")
      (evidence "terminology=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: What other explanation could fit?
; Conditions: (knowledge-candidate) (field (key "alternatives") (value "missing"))
; Consequence: record validation-finding alternatives.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-ALTERNATIVES
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "alternatives") (value "missing"))
  =>
  (assert (validation-finding
      (code "alternatives")
      (text "What other explanation could fit?")
      (rule "ACQ-MISSING-ALTERNATIVES")
      (evidence "alternatives=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: What observation separates the alternatives?
; Conditions: (knowledge-candidate) (field (key "differentiation") (value "missing"))
; Consequence: record validation-finding differentiation.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-DIFFERENTIATION
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "differentiation") (value "missing"))
  =>
  (assert (validation-finding
      (code "differentiation")
      (text "What observation separates the alternatives?")
      (rule "ACQ-MISSING-DIFFERENTIATION")
      (evidence "differentiation=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: Which supported implement does this apply to?
; Conditions: (knowledge-candidate) (field (key "tool") (value "missing"))
; Consequence: record validation-finding tool.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-TOOL
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "tool") (value "missing"))
  =>
  (assert (validation-finding
      (code "tool")
      (text "Which supported implement does this apply to?")
      (rule "ACQ-MISSING-TOOL")
      (evidence "tool=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: When would this rule fail to apply?
; Conditions: (knowledge-candidate) (field (key "exceptions") (value "missing"))
; Consequence: record validation-finding exceptions.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-EXCEPTIONS
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "exceptions") (value "missing"))
  =>
  (assert (validation-finding
      (code "exceptions")
      (text "When would this rule fail to apply?")
      (rule "ACQ-MISSING-EXCEPTIONS")
      (evidence "exceptions=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: Has a human confirmed the structured interpretation?
; Conditions: (knowledge-candidate) (field (key "confirmed") (value "missing"))
; Consequence: record validation-finding confirmed.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule ACQ-MISSING-CONFIRMED
  (declare (salience 40))
  (knowledge-candidate)
  (field (key "confirmed") (value "missing"))
  =>
  (assert (validation-finding
      (code "confirmed")
      (text "Has a human confirmed the structured interpretation?")
      (rule "ACQ-MISSING-CONFIRMED")
      (evidence "confirmed=missing")
      (state "insufficient evidence")
      (priority 40))))

; Purpose: Replace unsupported certainty with a qualitative claim.
; Conditions: (field (key "confidence-claim") (value "unsupported"))
; Consequence: record validation-finding confidence.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule VAL-CONFIDENCE
  (declare (salience 65))
  (field (key "confidence-claim") (value "unsupported"))
  =>
  (assert (validation-finding
      (code "confidence")
      (text "Replace unsupported certainty with a qualitative claim.")
      (rule "VAL-CONFIDENCE")
      (evidence "confidence=unsupported")
      (state "insufficient evidence")
      (priority 65))))

; Purpose: Provide an eligible source for this evidence scope.
; Conditions: (knowledge-candidate (scope ?s)) (field (key "citation") (value ?id)) (not (eligible-source (scope ?s) (id ?id)))
; Consequence: record validation-finding source.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule VAL-SOURCE
  (declare (salience 65))
  (knowledge-candidate (scope ?s))
  (field (key "citation") (value ?id))
  (not (eligible-source (scope ?s) (id ?id)))
  =>
  (assert (validation-finding
      (code "source")
      (text "Provide an eligible source for this evidence scope.")
      (rule "VAL-SOURCE")
      (evidence ?id ?s)
      (state "insufficient evidence")
      (priority 65))))

; Purpose: Define the vague descriptor using observable evidence.
; Conditions: (field (key "descriptor") (value ?d)) (vague-term (term ?d))
; Consequence: record validation-finding terminology.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule VAL-TERMINOLOGY
  (declare (salience 65))
  (field (key "descriptor") (value ?d))
  (vague-term (term ?d))
  =>
  (assert (validation-finding
      (code "terminology")
      (text "Define the vague descriptor using observable evidence.")
      (rule "VAL-TERMINOLOGY")
      (evidence ?d)
      (state "insufficient evidence")
      (priority 65))))

; Purpose: This condition and action already occur in the active knowledge.
; Conditions: (knowledge-candidate (tool ?t) (scope ?s) (signature ?p) (action ?a)) (known-rule (tool ?t) (scope ?s) (signature ?p) (action ?a))
; Consequence: record validation-finding duplicate.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule VAL-DUPLICATE
  (declare (salience 80))
  (knowledge-candidate (tool ?t) (scope ?s) (signature ?p) (action ?a))
  (known-rule (tool ?t) (scope ?s) (signature ?p) (action ?a))
  =>
  (assert (validation-finding
      (code "duplicate")
      (text "This condition and action already occur in the active knowledge.")
      (rule "VAL-DUPLICATE")
      (evidence ?p)
      (state "insufficient evidence")
      (priority 80))))

; Purpose: These conditions already lead to another action. Review potential overlap.
; Conditions: (knowledge-candidate (tool ?t) (scope ?s) (signature ?p) (action ?a)) (known-rule (tool ?t) (scope ?s) (signature ?p) (action ?b&~?a))
; Consequence: record validation-finding contradiction.
; Source/method: SYS-001
; Scope: Structured elicitation; human review required.
(defrule VAL-CONTRADICTION
  (declare (salience 80))
  (knowledge-candidate (tool ?t) (scope ?s) (signature ?p) (action ?a))
  (known-rule (tool ?t) (scope ?s) (signature ?p) (action ?b&~?a))
  =>
  (assert (validation-finding
      (code "contradiction")
      (text "These conditions already lead to another action. Review potential overlap.")
      (rule "VAL-CONTRADICTION")
      (evidence ?p)
      (state "insufficient evidence")
      (priority 80))))

; Purpose: challenge absolute wording.
; Conditions: an explicit absolute marker occurs in a supplied statement.
; Consequence: request clarification before review.
; Source/method: SYS-001 elicitation policy.
; Scope: two lexical markers; human interpretation remains required.
(defrule VAL-ABSOLUTE-CLAIM
  (declare (salience 65))
  (field (key "statement") (value ?claim))
  (test (or (str-index "100%" ?claim) (str-index "guaranteed" ?claim)))
  =>
  (assert (validation-finding
      (code "absolute_claim")
      (text "What evidence supports the absolute claim? Rephrase the statement within the observations available.")
      (rule "VAL-ABSOLUTE-CLAIM")
      (evidence "statement")
      (priority 65))))

; Purpose: The hypothesis was generated from the listed observations.
; Conditions: (hypothesis (code ?h) (rule ?r) (evidence $?e)) (rule-provenance (rule ?r) (source ?s))
; Consequence: record explanation-event hypothesis_basis.
; Source/method: SYS-001
; Scope: Preliminary assessment of ordinary hand implements.
(defrule EXP-EVIDENCE-001
  (declare (salience -5))
  (hypothesis (code ?h) (rule ?r) (evidence $?e))
  (rule-provenance (rule ?r) (source ?s))
  =>
  (assert (explanation-event
      (code "hypothesis_basis")
      (text "The hypothesis was generated from the listed observations.")
      (rule "EXP-EVIDENCE-001")
      (evidence ?h ?r ?s ?e)
      (state "insufficient evidence")
      (priority -5))))
