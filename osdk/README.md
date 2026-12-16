<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-seihan — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-seihan-v1`
- **Display Name**: Seihan Plate Planning Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `seihanPlatePlanningToRepositoryAnchor` -> `gov.RepositoryAnchor`, `seihanPlatePlanningToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `SeihanPlateJob` (PK: `entityId`) — A plate-making job request specifying page count, colors, paper dimensions, bleed, and trap settings.
- `SeihanPlate` (PK: `entityId`) — An individual printing plate derived from a plate job, representing one color separation.
- `SeihanImpositionPlan` (PK: `entityId`) — An imposition plan specifying page arrangement, trim dimensions, and signature count for a plate job.
- `SeihanPaperSpec` (PK: `entityId`) — A registered paper stock specification including dimensions, weight, and finish characteristics.
- `SeihanFinding` (PK: `entityId`) — A pre-press finding or issue identified during plate planning that must be resolved before output.
