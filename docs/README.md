# Sobremesa documentation

Every Sobremesa document has a place in a four-level hierarchy, set by [Tarjeta 00](TARJETA_00.md) section 13. A lower level must respect every level above it. When two documents disagree, the conflict is named with a recommendation before any major change is made.

| Level | What it is | Documents |
|---|---|---|
| **1. Tarjeta 00 — permanent instructions** | The project's fundamental rules: educational philosophy, teaching and curriculum rules, development rules, product identity, quality standards | [`TARJETA_00.md`](TARJETA_00.md) (Spanish, authoritative) · [`TARJETA_00.en.md`](TARJETA_00.en.md) (English translation) · [`TARJETA_00_RECONCILIATION.md`](TARJETA_00_RECONCILIATION.md) (how it fits the earlier rules and the audit) |
| **2. Master Product Blueprint** | The whole product: vision, architecture, curriculum, experience, AI tutor, learning systems, progression, features, phased development | [`MASTER_PRODUCT_BLUEPRINT.md`](MASTER_PRODUCT_BLUEPRINT.md) (approved 24 Nov 2026) · Tarjeta 02, which sets *how* the blueprint is built and must follow it: [`SOBREMESA_REQUISITOS_DEL_PRODUCTO.md`](SOBREMESA_REQUISITOS_DEL_PRODUCTO.md) (requirements and architecture, Spanish) · [`SOBREMESA_DIAGRAMA_ARQUITECTURA.md`](SOBREMESA_DIAGRAMA_ARQUITECTURA.md) (architecture diagrams) |
| **3. Specialised blueprints** | One system each, e.g. Pre-A1 → C2 curriculum, lesson architecture, vocabulary, grammar, adaptive engine, assessment, AI tutor, listening, speaking, journal, audio, interface design | Not written yet; each is written when its phase starts |
| **4. Implementation** | Development tasks, changes, tests and status | [`SOBREMESA_PROJECT_AUDIT.md`](../SOBREMESA_PROJECT_AUDIT.md) and [`SOBREMESA_AUDITORIA_DEL_PROYECTO.md`](../SOBREMESA_AUDITORIA_DEL_PROYECTO.md) (24 Nov 2026 snapshots; their roadmaps are replaced by Blueprint section 14) · `SOBREMESA_PROJECT_STATUS.md` (work status) · pull requests |
