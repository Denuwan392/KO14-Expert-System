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

(deftemplate profile-query (slot term (type STRING)) (slot crop (type STRING)) (slot size (type STRING)))
(deftemplate passage (slot id (type STRING)) (slot statement (type STRING)))
(deftemplate relationship
  (slot extent (type STRING)) (slot spelling (type STRING)) (slot proposed (type STRING))
  (slot existing (type STRING)) (slot other (type STRING)))
(deftemplate deferred (slot key (type STRING)))

(deftemplate classification-result
  (slot code (type STRING))
  (slot text (type STRING))
  (slot rule (type STRING))
  (multislot evidence (type STRING))
  (slot state (type STRING) (default "insufficient evidence"))
  (slot priority (type INTEGER) (default 0)))

