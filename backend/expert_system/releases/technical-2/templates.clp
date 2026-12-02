(deftemplate investigation (slot task (type STRING)) (slot scope (type STRING) (default "normal")))
(deftemplate technical-input (slot key (type STRING)) (slot value (type STRING)))

(deftemplate comparison (slot comparable (type STRING)) (slot low (type FLOAT)) (slot high (type FLOAT)) (slot minimum (type FLOAT)) (slot maximum (type FLOAT)))

(deftemplate technical-term (slot value (type STRING)))

(deftemplate test-report (slot parameter (type STRING)))

(deftemplate technical-question (slot task (type STRING)) (slot key (type STRING)) (slot text (type STRING)))

(deftemplate relevant (slot key (type STRING)) (slot reason (type STRING)) (slot priority (type INTEGER)))
(deftemplate seed (slot task (type STRING)) (slot key (type STRING)))
(deftemplate dependency (slot task (type STRING)) (slot observed (type STRING)) (slot value (type STRING)) (slot needed (type STRING)) (slot reason (type STRING)))
