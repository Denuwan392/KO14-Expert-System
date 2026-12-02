; Purpose: The claim remains unverified. Record the statement without promoting it to executable engineering guidance.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule IND-SOURCE-GAP
  (declare (salience 20))
  (investigation (task "indigenous"))
  (technical-input (key "published_source") (value "no"))
  =>
  (assert (hypothesis (code "unverified_claim") (text "The claim remains unverified. Record the statement without promoting it to executable engineering guidance.") (rule "IND-SOURCE-GAP") (evidence "(technical-input (key \"published_source\") (value \"no\"))") (state "possible") (priority 20))))

; Purpose: The report supplies a source, time and locality. Interpretation remains bounded to that evidence; contemporary practice requires separate evidence.
; Source: SL-002. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule IND-HISTORICAL-SCOPE
  (declare (salience 20))
  (investigation (task "indigenous"))
  (technical-input (key "published_source") (value "yes"))
  (technical-input (key "historical_context") (value "yes"))
  (technical-input (key "locality") (value "yes"))
  =>
  (assert (classification-result (code "documented_context") (text "The report supplies a source, time and locality. Interpretation remains bounded to that evidence; contemporary practice requires separate evidence.") (rule "IND-HISTORICAL-SCOPE") (evidence "(technical-input (key \"published_source\") (value \"yes\"))" "(technical-input (key \"historical_context\") (value \"yes\"))" "(technical-input (key \"locality\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: Treat coconut-oil superiority or uniquely Sri Lankan origin as an open research question. Record the passage, treatment context and comparative evidence.
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule IND-OIL-CLAIM
  (declare (salience 20))
  (investigation (task "indigenous"))
  (technical-input (key "oil_claim") (value "yes"))
  =>
  (assert (recommendation (code "oil_research_question") (text "Treat coconut-oil superiority or uniquely Sri Lankan origin as an open research question. Record the passage, treatment context and comparative evidence.") (rule "IND-OIL-CLAIM") (evidence "(technical-input (key \"oil_claim\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: The recorded glossary uses yakede for iron.
; Source: SL-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule IND-TERM-YAKEDE
  (declare (salience 25))
  (investigation (task "indigenous"))
  (technical-term (value "yakede"))
  =>
  (assert (classification-result (code "documented_term") (text "The recorded glossary uses yakede for iron.") (rule "IND-TERM-YAKEDE") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))

; Purpose: The recorded glossary uses yamanno for iron smelters.
; Source: SL-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule IND-TERM-YAMANNO
  (declare (salience 25))
  (investigation (task "indigenous"))
  (technical-term (value "yamanno"))
  =>
  (assert (classification-result (code "documented_term") (text "The recorded glossary uses yamanno for iron smelters.") (rule "IND-TERM-YAMANNO") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))

; Purpose: The recorded glossary glosses pana povanawa as quenching. This historical translation supplies no treatment parameters.
; Source: SL-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule IND-TERM-PANA-POVANAWA
  (declare (salience 25))
  (investigation (task "indigenous"))
  (technical-term (value "pana povanawa"))
  =>
  (assert (classification-result (code "documented_term") (text "The recorded glossary glosses pana povanawa as quenching. This historical translation supplies no treatment parameters.") (rule "IND-TERM-PANA-POVANAWA") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))

; Purpose: The recorded glossary identifies thalimana as foot bellows used in iron production.
; Source: SL-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule IND-TERM-THALIMANA
  (declare (salience 25))
  (investigation (task "indigenous"))
  (technical-term (value "thalimana"))
  =>
  (assert (classification-result (code "documented_term") (text "The recorded glossary identifies thalimana as foot bellows used in iron production.") (rule "IND-TERM-THALIMANA") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))

; Purpose: Interpret udalu as mammoty within the cited vocabulary.
; Source: SL-005. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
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
; Source: SL-005. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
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
; Source: SL-005. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule HIS-BORING-INSTRUMENT
  (declare (salience 20))
  (profile-query (term "gal-torapanaya"))
  (passage (id "INDIGENOUS-009") (statement ?passage))
  =>
  (assert (hypothesis
    (code "boring_instrument") (rule "HIS-BORING-INSTRUMENT")
    (text ?passage)
    (evidence "term=gal-torapanaya" "INDIGENOUS-009") (state "supported") (priority 20))))

; Purpose: Interpret lokuru as foundry worker within the cited vocabulary.
; Source: SL-006. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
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
; Source: SL-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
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
; Source: SL-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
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
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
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
; Source: SYS-001. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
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
; Source: SL-005. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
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
; Source: SL-004. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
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
; Source: SL-007. See the registered passage locator.
; Conditions and consequences: executable production below.
; Scope: reported evidence only; no safety certification or processing instructions.
(defrule FUN-UDALU-GAANAWA
  (declare (salience 25))
  (profile-query (term "udalu gaanawa"))
  (passage (id "INDIGENOUS-014"))
  =>
  (assert (classification-result (code "weeding_task") (rule "FUN-UDALU-GAANAWA")
    (text "The source records this expression for a weeding activity.")
    (evidence "term=udalu gaanawa" "INDIGENOUS-014") (state "supported") (priority 25))))
