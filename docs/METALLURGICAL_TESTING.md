# Metallurgical Testing


<!-- phase3-generated -->
## Existing test evidence

TST-HARDNESS-SCOPE derives identified_measurement from method, scale and a reported hardness result. TST-PROVENANCE then requires specimen linkage. TST-SCALE-LIMIT prevents directly ranking incompatible scales. NIST SP960-5 §3.4.11 explains the limits of approximate conversions.

Measurement supports finite tuples for Rockwell HRC/HRBW, Vickers HV, Brinell HBW, tensile strength MPa, impact energy J, profilometry Ra/Rq in um and chemical carbon mass_percent. The tuple checks validate representation. They do not validate calibration, indenter load, specimen geometry or complete standards compliance. Those belong in report conditions and human review.

The advanced form accepts Reported value, Reported uncertainty, Measurement conditions, Laboratory report identifier, Applicable specification identifier, Requirement lower bound and Requirement upper bound. The requirement uses the report's selected method and unit in the UI. The API also accepts a distinct comparator. QLT-INTERVAL rules compare the interval with supplied bounds. Boundary overlap stays unresolved. No acceptance threshold is supplied by KO14.
