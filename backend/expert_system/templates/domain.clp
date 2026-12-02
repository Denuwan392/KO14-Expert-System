





(deftemplate knowledge-candidate (slot scope (type STRING)))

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

(deftemplate profile-query (slot term (type STRING)) (slot crop (type STRING)) (slot size (type STRING)))
(deftemplate passage (slot id (type STRING)) (slot statement (type STRING)))
(deftemplate relationship
  (slot extent (type STRING)) (slot spelling (type STRING)) (slot proposed (type STRING))
  (slot existing (type STRING)) (slot other (type STRING)))


(deftemplate classification-result
  (slot code (type STRING))
  (slot text (type STRING))
  (slot rule (type STRING))
  (multislot evidence (type STRING))
  (slot state (type STRING) (default "insufficient evidence"))
  (slot priority (type INTEGER) (default 0)))


(deftemplate investigation (slot task (type STRING)) (slot scope (type STRING) (default "normal")))
(deftemplate technical-input (slot key (type STRING)) (slot value (type STRING)))

(deftemplate comparison (slot comparable (type STRING)) (slot low (type FLOAT)) (slot high (type FLOAT)) (slot minimum (type FLOAT)) (slot maximum (type FLOAT)))

(deftemplate technical-term (slot value (type STRING)))

(deftemplate test-report (slot parameter (type STRING)))

(deftemplate technical-question (slot task (type STRING)) (slot key (type STRING)) (slot text (type STRING)))

(deftemplate relevant (slot key (type STRING)) (slot reason (type STRING)) (slot priority (type INTEGER)))
(deftemplate seed (slot task (type STRING)) (slot key (type STRING)))
(deftemplate dependency (slot task (type STRING)) (slot observed (type STRING)) (slot value (type STRING)) (slot needed (type STRING)) (slot reason (type STRING)))

(deftemplate required-field (slot module (type STRING)) (slot key (type STRING)) (slot code (type STRING)) (slot question (type STRING)))
(deftemplate method-unit (slot method (type STRING)) (slot unit (type STRING)))
