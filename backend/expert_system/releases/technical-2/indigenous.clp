
; Purpose: The claim remains unverified. Record the statement without promoting it to executable engineering guidance.
; Conditions: task and evidence below.
; Consequence: hypothesis unverified_claim.
; Source: SYS-001.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule IND-SOURCE-GAP
  (declare (salience 20))
  (investigation (task "indigenous"))
  (technical-input (key "published_source") (value "no"))
  =>
  (assert (hypothesis (code "unverified_claim") (text "The claim remains unverified. Record the statement without promoting it to executable engineering guidance.") (rule "IND-SOURCE-GAP") (evidence "(technical-input (key \"published_source\") (value \"no\"))") (state "possible") (priority 20))))

; Purpose: The report supplies a source, time and locality. Interpretation remains bounded to that evidence; contemporary practice requires separate evidence.
; Conditions: task and evidence below.
; Consequence: classification-result documented_context.
; Source: SL-002.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule IND-HISTORICAL-SCOPE
  (declare (salience 20))
  (investigation (task "indigenous"))
  (technical-input (key "published_source") (value "yes"))
  (technical-input (key "historical_context") (value "yes"))
  (technical-input (key "locality") (value "yes"))
  =>
  (assert (classification-result (code "documented_context") (text "The report supplies a source, time and locality. Interpretation remains bounded to that evidence; contemporary practice requires separate evidence.") (rule "IND-HISTORICAL-SCOPE") (evidence "(technical-input (key \"published_source\") (value \"yes\"))" "(technical-input (key \"historical_context\") (value \"yes\"))" "(technical-input (key \"locality\") (value \"yes\"))") (state "possible") (priority 20))))

; Purpose: Treat coconut-oil superiority or uniquely Sri Lankan origin as an open research question. Record the passage, treatment context and comparative evidence.
; Conditions: task and evidence below.
; Consequence: recommendation oil_research_question.
; Source: SYS-001.
; Scope: existing records for ordinary non-weapon components; qualified interpretation.
(defrule IND-OIL-CLAIM
  (declare (salience 20))
  (investigation (task "indigenous"))
  (technical-input (key "oil_claim") (value "yes"))
  =>
  (assert (recommendation (code "oil_research_question") (text "Treat coconut-oil superiority or uniquely Sri Lankan origin as an open research question. Record the passage, treatment context and comparative evidence.") (rule "IND-OIL-CLAIM") (evidence "(technical-input (key \"oil_claim\") (value \"yes\"))") (state "possible") (priority 20))))
; Purpose: interpret documented terminology.
; Conditions: named glossary entry.
; Consequence: source-specific classification.
; Source: SL-001 Appendix A, pp.337–338.
; Scope: historical terminology, no processing prescription.
(defrule IND-TERM-YAKEDE
  (declare (salience 25))
  (investigation (task "indigenous"))
  (technical-term (value "yakede"))
  =>
  (assert (classification-result (code "documented_term") (text "The recorded glossary uses yakede for iron.") (rule "IND-TERM-YAKEDE") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))
; Purpose: interpret documented terminology.
; Conditions: named glossary entry.
; Consequence: source-specific classification.
; Source: SL-001 Appendix A, pp.337–338.
; Scope: historical terminology, no processing prescription.
(defrule IND-TERM-YAMANNO
  (declare (salience 25))
  (investigation (task "indigenous"))
  (technical-term (value "yamanno"))
  =>
  (assert (classification-result (code "documented_term") (text "The recorded glossary uses yamanno for iron smelters.") (rule "IND-TERM-YAMANNO") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))
; Purpose: interpret documented terminology.
; Conditions: named glossary entry.
; Consequence: source-specific classification.
; Source: SL-001 Appendix A, pp.337–338.
; Scope: historical terminology, no processing prescription.
(defrule IND-TERM-PANA-POVANAWA
  (declare (salience 25))
  (investigation (task "indigenous"))
  (technical-term (value "pana povanawa"))
  =>
  (assert (classification-result (code "documented_term") (text "The recorded glossary glosses pana povanawa as quenching. This historical translation supplies no treatment parameters.") (rule "IND-TERM-PANA-POVANAWA") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))
; Purpose: interpret documented terminology.
; Conditions: named glossary entry.
; Consequence: source-specific classification.
; Source: SL-001 Appendix A, pp.337–338.
; Scope: historical terminology, no processing prescription.
(defrule IND-TERM-THALIMANA
  (declare (salience 25))
  (investigation (task "indigenous"))
  (technical-term (value "thalimana"))
  =>
  (assert (classification-result (code "documented_term") (text "The recorded glossary identifies thalimana as foot bellows used in iron production.") (rule "IND-TERM-THALIMANA") (state "supported") (evidence "SL-001 Appendix A, pp.337-338") (priority 25))))
