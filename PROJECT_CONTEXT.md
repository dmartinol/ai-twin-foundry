# Project Context

This document defines the domain vocabulary, core principles, and technical framing of the AI Twin Foundry. It is intended for contributors and AI assistants working in this repository.

For the vision and moral foundation, read [MANIFESTO.md](MANIFESTO.md) first.

---

## Domain Vocabulary

**AI Twin**
A persistent, human-owned representation of a person's professional identity. Not a chatbot. Not a generic agent. A system that captures how a specific person thinks, decides, and communicates — and acts on their behalf within defined limits.

**Twin Profile**
The structured output of the Twin Foundry's extraction process. Contains: engineering principles, decision patterns, capability map, known blind spots, risk tolerance, and escalation triggers.

**Capability**
A stable professional ability of the human — for example, Architecture Judgment, Risk Assessment, or Technical Communication. Capabilities are the primary layer. Agents are derived from capabilities.

**Agent**
An executable expression of one or more capabilities. An Architecture Review Agent inherits the human's architectural judgment; a Code Review Agent inherits their code quality standards. Agents are not independent — they are projections of the Twin.

**Evidence**
Any professional artifact that reveals how a person thinks. This includes code, code review comments, architecture decision records, meeting transcripts, design documents, postmortems, learning notes, and presentations. Evidence is the input to the Foundry.

**Twin Evidence Package**
The structured collection of evidence gathered during the interview skill. It organizes raw artifacts by category and preserves the context in which they were produced.

**Human Dividend**
The principle that every automation should return measurable benefit to the human — not only productivity gains to the organization. The Twin's success metric is not throughput. It is time, energy, and judgment returned to its human counterpart.

**Judgment**
The capacity to make good decisions under uncertainty, given competing constraints and incomplete information. A Twin is not trained on information. It is trained on decisions — the tradeoffs, priorities, and values visible in a person's professional record.

**Escalation**
The Twin's recognition that a decision exceeds its confidence or authorization. A well-calibrated Twin knows what it does not know and surfaces that boundary explicitly rather than guessing.

---

## Architecture Overview

```
Human Experience
    ↓
Evidence Sources
(repos, reviews, ADRs, transcripts, notes, postmortems)
    ↓
Twin Interview Skill
(structured elicitation conversation)
    ↓
Twin Evidence Package
    ↓
AI Twin Foundry
(extraction pipeline)
    ↓
Twin Profile
    ↓
Capability Map
    ↓
Specialized Agents
    ↓
Human Feedback Loop
    ↓
Twin Evolution
```

---

## Core Principles

**1. Trained on decisions, not information.**
Artifacts are valuable not for their content but for the decisions they reveal. An ADR is evidence of a tradeoff. A code review comment is evidence of a standard. A postmortem is evidence of failure analysis. The Foundry extracts signals of judgment, not just facts.

**2. Every professional action is evidence.**
Accepted recommendations, rejected designs, overrides, mistakes, escalations — all of these reveal something about the human. A Twin built only from successes is not experienced. It is lucky.

**3. Capabilities are primary. Agents are derived.**
The Twin has capabilities (Architecture Judgment, Risk Assessment). Agents are how those capabilities are exercised in specific contexts. Adding a new agent does not change the Twin — it applies it differently.

**4. The Twin grows like the human grows.**
A graduate Twin is not a senior Twin. Confidence, autonomy, and scope expand as evidence accumulates and feedback is integrated. The maturity of the Twin reflects the maturity of its evidence base.

**5. The human remains the center.**
The Twin acts on behalf of the human, within limits set by the human. It escalates when uncertain. It does not replace the human's judgment — it extends it.

**6. Raw evidence never leaves the owner's control.**
The Foundry processes evidence; it does not store it centrally. The Twin Profile is a derived artifact. The original materials remain with the human who provided them.

---

## What This Project Is Not

- **Not a chatbot.** The Twin does not have generic conversations. It acts with the judgment of a specific person.
- **Not a productivity tool.** The goal is not to do more work faster. It is to preserve human expertise and return time to humans.
- **Not an agent framework.** This is not LangChain, AutoGPT, or a workflow engine. Those are infrastructure. The Twin is the identity layer above them.
- **Not a replacement for human judgment.** The Twin is calibrated to know its limits. Where it is uncertain, it says so. Where a decision requires the human, it escalates.

---

## Open Questions (Technical)

- How do we extract judgment signals from evidence reliably?
- How do we represent confidence in a capability?
- How do we evaluate whether a Twin response resembles the human's?
- How do we update a Twin safely as new evidence arrives?
- How do we separate private evidence from the derived Twin Profile?

See [docs/07-open-questions.md](docs/07-open-questions.md) for the full list.
