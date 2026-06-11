# MVP Plan — Twin Foundry v0.1

## The Hypothesis

> From evidence alone, can we reconstruct a person's professional judgment well enough that a peer would say: "This sounds like how they think"?

This is the question Twin Foundry v0.1 is designed to answer.

The MVP is not a product. It is an experiment with a specific, testable claim.

---

## Scope

### What the MVP Includes

**1. The Interview Skill**
A structured, AI-guided conversation that elicits professional evidence from a human. The skill asks not just "what have you built?" but "what did you decide, and why?" It covers all major evidence categories and produces a Twin Evidence Package.

**2. The Twin Evidence Package**
A structured collection of a person's professional artifacts, organized by type and annotated with context. This is the raw material for extraction.

**3. The Twin Profile**
The extracted representation of the person's engineering principles, decision patterns, capability map, known blind spots, and escalation triggers. Produced by the Foundry's extraction pipeline from the Evidence Package.

**4. The Architecture Review Agent**
A first specialized agent derived from the Twin Profile. Given an architecture proposal, it produces a review that reflects the human's judgment style — including what risks it would flag, how it would prioritize concerns, and when it would escalate.

### What the MVP Explicitly Does Not Include

- A market or licensing layer
- Governance enforcement (policy: 1 Human → 1 Twin)
- Real-time agent runtime or orchestration
- A Twin maturity progression system
- Continuous learning after the initial profile is built
- A public-facing website or Docusaurus documentation site

---

## Evidence Sources for v0.1

The interview skill will collect from all major categories:

| Source | What it reveals |
|---|---|
| Git repositories | Coding style, architecture decisions, technical depth |
| Code review comments | Quality standards, recurring concerns, judgment under review |
| Architecture Decision Records (ADRs) | Decision logic, tradeoffs considered, principles applied |
| Meeting transcripts | Reasoning style, collaboration behavior, communication patterns |
| Design documents | Abstraction level, explanation style, risk framing |
| Learning notes and reflections | Growth path, acknowledged mistakes, conscious lessons |
| Incident postmortems | Failure analysis, operational judgment, accountability patterns |
| Presentations | Audience awareness, abstraction choices, persuasion style |

Not all sources are required. The interview skill guides the human through what they have, not what they wish they had.

---

## Success Criterion

The MVP succeeds if: a peer who knows the human evaluates the Twin's architecture review and says it is indistinguishable from what the human would have written.

Specifically, the peer will assess:

| Dimension | Question |
|---|---|
| Risk detection | Does the Twin flag the same risks the human would? |
| Priority ordering | Does it rank concerns in the same order? |
| Communication style | Does it sound like the human's voice? |
| Escalation accuracy | Does it know when it should not decide alone? |
| Self-awareness | Does it acknowledge what it does not know? |

---

## What Failure Teaches Us

If the Twin's review does not resemble the human's, we will learn something important:

- Is the evidence insufficient? (More or different sources needed)
- Is the extraction too shallow? (Signals not captured accurately)
- Is judgment too contextual to reconstruct from artifacts? (Harder problem than assumed)

Either outcome advances our understanding.

---

## Timeline

This MVP is a research experiment. There is no deadline. Progress is driven by what is learned, not by a sprint schedule.

---

*See also: [The Interview Skill Experiment](../experiments/twin-interview-skill.md) | [Open Questions](07-open-questions.md)*
