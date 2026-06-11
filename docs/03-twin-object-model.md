# Twin Object Model

This document describes the data structures and object model that represent an AI Twin and its components.

These schemas are working definitions — they will evolve as experiments produce feedback. The goal here is shared vocabulary, not finalized specification.

---

## Twin Profile

The Twin Profile is the primary output of the Foundry's extraction process. It is a structured, human-readable (and machine-parseable) representation of a person's professional identity.

```yaml
TwinProfile:
  identity:
    name: string
    created_at: date
    updated_at: date
    evidence_sources: list[EvidenceSource]

  principles:
    - "Prefer simplicity over cleverness"
    - "Design for observability from the beginning"
    - "Avoid premature abstraction"
    - "Prefer boring technology for small teams"

  strengths:
    - domain: Architecture
      description: "Systems thinking, long-term tradeoff analysis"
    - domain: Technical Communication
      description: "Clear writing, appropriate abstraction for audience"

  blind_spots:
    - "Tends to underestimate operational complexity of new technologies"
    - "Frontend polish and visual design"

  risk_profile:
    tolerance: medium   # low | medium | high
    escalates_on:
      - "Security-sensitive decisions"
      - "Irreversible production changes"
      - "High-cost infrastructure choices"
      - "Legal or compliance risk"

  decision_patterns:
    - "Asks who will operate the system before approving an architecture"
    - "Challenges complexity that doesn't have an explicit benefit"
    - "Looks for missing observability before sign-off"
    - "Questions vendor lock-in on any infrastructure choice"

  capabilities:
    - ref: capability/architecture-judgment
    - ref: capability/risk-assessment
    - ref: capability/technical-communication
```

---

## Capability

Capabilities are the primary building blocks of a Twin. Agents are derived from capabilities.

```yaml
Capability:
  name: Architecture Judgment
  description: >
    The ability to evaluate system designs for soundness, risk, long-term maintainability,
    and alignment with team constraints.
  confidence: 0.87        # 0.0 – 1.0, derived from evidence volume and consistency
  maturity: Senior        # Graduate | Junior | Mid-Level | Senior | Principal
  evidence_sources:
    - ADRs
    - Architecture Reviews
    - Design Documents
    - Incident Postmortems
  agents:
    - Architecture Review Agent
    - Design Critique Agent
```

---

## Evidence Source

```yaml
EvidenceSource:
  type: code_review       # git_repo | code_review | adr | meeting_transcript |
                          # email | slack | design_doc | postmortem | learning_note
                          # | presentation | mentoring
  description: string
  date_range:
    from: date
    to: date
  artifact_count: integer
  privacy: private        # private | anonymized | public
```

---

## Twin Evidence Package

The raw collection produced by the interview skill before extraction begins.

```yaml
TwinEvidencePackage:
  created_at: date
  human_id: string        # opaque identifier — not stored centrally
  evidence:
    - type: git_repo
      artifacts: list[...]
    - type: code_review
      artifacts: list[...]
    - type: adr
      artifacts: list[...]
    - type: meeting_transcript
      artifacts: list[...]
    - type: learning_note
      artifacts: list[...]
    - type: postmortem
      artifacts: list[...]
```

---

## Agent

```yaml
Agent:
  name: Architecture Review Agent
  type: judgment          # judgment | execution | communication | learning | governance
  derived_from:
    - capability: Architecture Judgment
    - capability: Risk Assessment
  twin_ref: TwinProfile
  confidence_threshold: 0.75    # below this, the agent escalates to human
  escalation_triggers:
    - "Decision is irreversible"
    - "Security implications present"
    - "Confidence below threshold"
```

---

*See also: [Capabilities and Agents](04-twin-capabilities-and-agents.md) | [Twin Foundry](02-twin-foundry.md)*
