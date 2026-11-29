# Unified sovereign v8 candidate — integration charter
Status: DESIGN / engineering candidate. Not a production release.
Controlling baseline: AMANAH 5.0 and inherited F02; lawful competent authority decisions prevail.
Physical lane: China → GCC direct; Malaysia governance and assurance. AHTE ⇄ direct authorised JAKIM exchange ⇄ JAKIM. No certification by the platform.

## Scope
Preserve ten planes, LC-01–40 identifiers, 34 HTEP profiles, 24 AI use cases, 35 invention candidates, all applicable Malaysian standards and destination market packs. GS1 EPCIS/GDSN supplement HTEP; do not replace authority records. Microdot primary; optional NFC. Sinotrans logistics, Hengqin science, UKM–UNIPEQ, importer, distributor, retailer and consumer first-class flows. Non-custodial Islamic finance and Takaful/Retakaful only; T2/T3 disabled pending applicable approvals.
## Candidate implementation
lib/unified-v8/kernel.mjs is a pure policy decision helper, NOT an authenticated enforcement point. Trusted server must resolve every input, validate evidence and signatures, bind actor and object scope, obtain independent witness proofs, enforce database transaction and revocation epochs, and reject unknown context. Never expose caller-supplied verified booleans as a grant API. Gate identifiers are reserved; no claim that inherited gate definitions are implemented. Recall quantities require mutually exclusive physical reconciliation and competent closure.
## Integration work packages
- S0: retrieve exact 7.1 source commit, reconcile F02/4.2/F01 and all G71 records; approve standards applicability and direct JAKIM route.
- S1: transaction/outbox, scoped grants, signed OPA bundles, EPCIS all five event types, HTEP mappings, PQC/HSM, 3-of-4 independent checkpoints, tenant isolation, adversarial tests.
- S2: scientific methods and sample custody, microdot/NFC, Sertu, production IoT, Sinotrans WMS/TMS, ports.
- S3: GCC authority, importer/distributor, POS, offline recall, multilingual consumer and physical reconciliation.
- S4: licensed Islamic finance, Takaful/Retakaful, ESG, governed AI and approved token instruments.
- S5: load/chaos/recovery, sovereignty dependencies, independent qualification and expansion.
## Release boundary
Existing main and website are unchanged. Candidate tests can be run with node --test tests/unified-v8.test.mjs. No production keys, partner claims, external approvals or fabricated telemetry.
