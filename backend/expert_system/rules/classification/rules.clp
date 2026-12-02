
; Purpose: Interpret udalu as mammoty within the cited vocabulary.
; Conditions: (profile-query (term "udalu")), (passage (id "INDIGENOUS-006") (statement ?passage))
; Consequence: hypothesis / mammoty
; Source: SL-005, Chapter XI, paragraph beginning “The chief work of ordinary smiths”
; Scope: Historical catalogue interpretation only; a term alone cannot authenticate a specimen.
(defrule HIS-MAMMOTY
  (declare (salience 20))
  (profile-query (term "udalu"))
  (passage (id "INDIGENOUS-006") (statement ?passage))
  =>
  (assert (hypothesis
    (code "mammoty") (rule "HIS-MAMMOTY")
    (text ?passage)
    (evidence "term=udalu" "INDIGENOUS-006") (state "supported") (priority 20))))

; Purpose: Interpret de-keti as sickle within the cited vocabulary.
; Conditions: (profile-query (term "de-keti")), (passage (id "INDIGENOUS-007") (statement ?passage))
; Consequence: hypothesis / sickle
; Source: SL-005, XI, c22.35
; Scope: Historical catalogue interpretation only; a term alone cannot authenticate a specimen.
(defrule HIS-SICKLE
  (declare (salience 20))
  (profile-query (term "de-keti"))
  (passage (id "INDIGENOUS-007") (statement ?passage))
  =>
  (assert (hypothesis
    (code "sickle") (rule "HIS-SICKLE")
    (text ?passage)
    (evidence "term=de-keti" "INDIGENOUS-007") (state "supported") (priority 20))))

; Purpose: Interpret gal-torapanaya as boring instrument within the cited vocabulary.
; Conditions: (profile-query (term "gal-torapanaya")), (passage (id "INDIGENOUS-009") (statement ?passage))
; Consequence: hypothesis / boring_instrument
; Source: SL-005, XI, c22.30, figure 91
; Scope: Historical catalogue interpretation only; a term alone cannot authenticate a specimen.
(defrule HIS-BORING-INSTRUMENT
  (declare (salience 20))
  (profile-query (term "gal-torapanaya"))
  (passage (id "INDIGENOUS-009") (statement ?passage))
  =>
  (assert (hypothesis
    (code "boring_instrument") (rule "HIS-BORING-INSTRUMENT")
    (text ?passage)
    (evidence "term=gal-torapanaya" "INDIGENOUS-009") (state "supported") (priority 20))))

; Purpose: Interpret yamanno as smelter within the cited vocabulary.
; Conditions: (profile-query (term "yamanno")), (passage (id "INDIGENOUS-010") (statement ?passage))
; Consequence: hypothesis / smelter
; Source: SL-001, Appendix A, Glossary I, yamanno
; Scope: Historical catalogue interpretation only; a term alone cannot authenticate a specimen.
(defrule HIS-SMELTER
  (declare (salience 20))
  (profile-query (term "yamanno"))
  (passage (id "INDIGENOUS-010") (statement ?passage))
  =>
  (assert (hypothesis
    (code "smelter") (rule "HIS-SMELTER")
    (text ?passage)
    (evidence "term=yamanno" "INDIGENOUS-010") (state "supported") (priority 20))))

; Purpose: Interpret lokuru as foundry worker within the cited vocabulary.
; Conditions: (profile-query (term "lokuru")), (passage (id "INDIGENOUS-005") (statement ?passage))
; Consequence: hypothesis / foundry_worker
; Source: SL-006, Opening paragraph
; Scope: Historical catalogue interpretation only; a term alone cannot authenticate a specimen.
(defrule HIS-FOUNDRY-WORKER
  (declare (salience 20))
  (profile-query (term "lokuru"))
  (passage (id "INDIGENOUS-005") (statement ?passage))
  =>
  (assert (hypothesis
    (code "foundry_worker") (rule "HIS-FOUNDRY-WORKER")
    (text ?passage)
    (evidence "term=lokuru" "INDIGENOUS-005") (state "supported") (priority 20))))

; Purpose: Interpret yapas as ore within the cited vocabulary.
; Conditions: (profile-query (term "yapas")), (passage (id "INDIGENOUS-003") (statement ?passage))
; Consequence: hypothesis / ore
; Source: SL-001, Appendix A, yapas
; Scope: Historical catalogue interpretation only; a term alone cannot authenticate a specimen.
(defrule HIS-ORE
  (declare (salience 20))
  (profile-query (term "yapas"))
  (passage (id "INDIGENOUS-003") (statement ?passage))
  =>
  (assert (hypothesis
    (code "ore") (rule "HIS-ORE")
    (text ?passage)
    (evidence "term=yapas" "INDIGENOUS-003") (state "supported") (priority 20))))

; Purpose: Interpret yabora as slag within the cited vocabulary.
; Conditions: (profile-query (term "yabora")), (passage (id "INDIGENOUS-004") (statement ?passage))
; Consequence: hypothesis / slag
; Source: SL-001, Appendix A, yabora
; Scope: Historical catalogue interpretation only; a term alone cannot authenticate a specimen.
(defrule HIS-SLAG
  (declare (salience 20))
  (profile-query (term "yabora"))
  (passage (id "INDIGENOUS-004") (statement ?passage))
  =>
  (assert (hypothesis
    (code "slag") (rule "HIS-SLAG")
    (text ?passage)
    (evidence "term=yabora" "INDIGENOUS-004") (state "supported") (priority 20))))

; Purpose: Which crop is associated with the implement in the collection record?
; Conditions: (hypothesis (code "sickle")), (profile-query (crop "unknown"))
; Consequence: question / crop
; Source: SYS-001, KO14 elicitation and assessment policy
; Scope: Historical catalogue interpretation only; a term alone cannot authenticate a specimen.
(defrule HIS-ASK-CROP
  (declare (salience 35))
  (hypothesis (code "sickle"))
  (profile-query (crop "unknown"))
  =>
  (assert (question
    (code "crop") (rule "HIS-ASK-CROP")
    (text "Which crop is associated with the implement in the collection record?")
    (evidence "HIS-SICKLE" "crop=unknown") (state "possible") (priority 35))))

; Purpose: Does the collection record describe the smaller form?
; Conditions: (hypothesis (code "sickle")), (profile-query (size "unknown"))
; Consequence: question / size
; Source: SYS-001, KO14 elicitation and assessment policy
; Scope: Historical catalogue interpretation only; a term alone cannot authenticate a specimen.
(defrule HIS-ASK-SIZE
  (declare (salience 35))
  (hypothesis (code "sickle"))
  (profile-query (size "unknown"))
  =>
  (assert (question
    (code "size") (rule "HIS-ASK-SIZE")
    (text "Does the collection record describe the smaller form?")
    (evidence "HIS-SICKLE" "size=unknown") (state "possible") (priority 35))))

; Purpose: The recorded use and relative size fit the historical kurakkan-reaping form.
; Conditions: (hypothesis (code "sickle")), (profile-query (crop "kurakkan") (size "smaller")), (passage (id "INDIGENOUS-008") (statement ?passage))
; Consequence: hypothesis / kurakkan_form
; Source: SL-005, XI, c22.36, plate XLV items 13–14
; Scope: Historical catalogue interpretation only; a term alone cannot authenticate a specimen.
(defrule HIS-KURAKKAN-FORM
  (declare (salience 20))
  (hypothesis (code "sickle"))
  (profile-query (crop "kurakkan") (size "smaller"))
  (passage (id "INDIGENOUS-008") (statement ?passage))
  =>
  (assert (hypothesis
    (code "kurakkan_form") (rule "HIS-KURAKKAN-FORM")
    (text "The recorded use and relative size fit the historical kurakkan-reaping form.")
    (evidence "HIS-SICKLE" "crop=kurakkan" "size=smaller" "INDIGENOUS-008") (state "possible") (priority 20))))

; Purpose: A shared collection is insufficient to assign a crucible-steel identity to its tools.
; Conditions: (profile-query (term "siyadoris collection")), (passage (id "HISTORICAL-007") (statement ?passage))
; Consequence: recommendation / collection_material
; Source: SL-004, p. 41, Discussion of the tools
; Scope: Historical catalogue interpretation only; a term alone cannot authenticate a specimen.
(defrule HIS-COLLECTION-MATERIAL
  (declare (salience 20))
  (profile-query (term "siyadoris collection"))
  (passage (id "HISTORICAL-007") (statement ?passage))
  =>
  (assert (recommendation
    (code "collection_material") (rule "HIS-COLLECTION-MATERIAL")
    (text "A shared collection is insufficient to assign a crucible-steel identity to its tools.")
    (evidence "term=siyadoris collection" "HISTORICAL-007") (state "possible") (priority 20))))

; Purpose: The source records this expression for a weeding activity.
; Conditions: (profile-query (term "udalu gaanawa")), (passage (id "INDIGENOUS-014"))
; Consequence: classification-result weeding_task.
; Source: SL-007, p. 87, field activities list.
; Scope: reported mammoty context; specimen condition needs separate evidence.
(defrule FUN-UDALU-GAANAWA
  (declare (salience 25))
  (profile-query (term "udalu gaanawa"))
  (passage (id "INDIGENOUS-014"))
  =>
  (assert (classification-result (code "weeding_task") (rule "FUN-UDALU-GAANAWA")
    (text "The source records this expression for a weeding activity.")
    (evidence "term=udalu gaanawa" "INDIGENOUS-014") (state "supported") (priority 25))))
