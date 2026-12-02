# Shell selection

|Option|Mechanism and integration implications for KO14|
|---|---|
|CLIPS with CLIPSPy|Named production files, native forward chaining, salience and an inspectable activation agenda meet the practical demonstration requirements. The Python adapter builds isolated native environments in-process.|
|JESS|A Java production-rule shell could support a comparable rule-based design. A Python service would also need JVM integration.|
|SWI-Prolog|Goals, unification and optional tabling support symbolic inference. Modelling the specific classroom exercise around a salience-ordered production agenda would require an explicit design for it.|
|Experta|Python facts and rule decorators provide a production-rule approach. The assignment specifically calls for shell productions that a professor can open as separate CLIPS files.|

This is an architectural comparison. Only CLIPS was installed and exercised. References include the [CLIPS guides](https://www.clipsrules.net/), [CLIPSPy introduction](https://clipspy.readthedocs.io/en/latest/), [SWI-Prolog tabled execution](https://www.swi-prolog.org/pldoc/man?section=tabling) and [Experta basics](https://experta.readthedocs.io/en/latest/thebasics.html).

