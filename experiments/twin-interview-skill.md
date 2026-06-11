# Experiment: The Twin Interview Skill

## Why This Experiment

Ideas without experiments are just hopes.

The foundational claim of the AI Twin Foundry is this:

> Can we reconstruct a person's professional judgment from the traces they have already left behind?

Every engineer, architect, designer, or analyst already produces evidence of how they think. It lives in the repositories they have committed to, the code reviews they have written, the architecture documents they have authored, the meeting notes where they pushed back on a bad idea, the postmortems where they reflected honestly on what went wrong.

This evidence is not just information. It is judgment made visible.

The interview skill is how we surface it. The interview is not a form — it is a conversation. It asks not just "what have you built?" but "what did you decide, and why?" Not just "what do you know?" but "where have you been wrong?"

Because a Twin trained only on successes is not an experienced Twin. It is a lucky one.

---

## What This Is

The Twin Interview Skill is the first artifact of the AI Twin Foundry.

It is a structured, AI-guided conversation between an AI and a human professional. Its purpose is to surface, organize, and package the evidence a person has already produced in the course of their work — and begin the process of building their AI Twin.

The interview is not a form. It is a conversation. It meets the human where they are, asks for what they have, and guides them toward sharing it in a way that reveals not just what they know, but how they think.

---

## The Core Question the Interview Is Trying to Answer

> Where is the evidence of this person's judgment?

Not their résumé. Not their job title. The actual artifacts — the things they wrote, reviewed, decided, and reflected on — that show how they reason about hard problems.

---

## Evidence Categories

The interview collects from the following categories. Not all are required. The skill adapts to what the human has.

| Category | Examples | What it reveals |
|---|---|---|
| Git repositories | GitHub repos, commit history, branch patterns | Coding style, architectural choices, technical depth |
| Code review comments | PR reviews given and received, inline comments | Quality standards, recurring concerns, communication style in review |
| Architecture Decision Records | ADRs, RFCs, design proposals | Decision logic, tradeoffs considered, principles applied |
| Meeting transcripts | Recorded discussions, 1:1 notes, design session notes | Reasoning style, collaboration patterns, how the person handles disagreement |
| Design documents | System designs, technical proposals, project briefs | Explanation style, abstraction level, risk framing |
| Learning notes and reflections | Blog posts, reading notes, retrospectives, journals | Growth path, acknowledged weaknesses, conscious lessons learned |
| Incident postmortems | On-call summaries, incident reviews, blameless post-mortems | Failure analysis, operational judgment, how the person reasons under pressure |
| Presentations | Slides, recorded talks, demo scripts | Audience awareness, persuasion style, how they simplify complex ideas |
| Mentoring conversations | Career conversations, code walkthroughs, growth feedback | Teaching style, values transmitted to others, how they describe excellence |

---

## What the Interview Is Not

- **Not a personality assessment.** The interview does not ask "who are you?" — it asks "what have you done, and what did you decide?"
- **Not a skills inventory.** This is not a list of technologies known. It is evidence of judgment applied.
- **Not a confession booth.** The failure questions are about learning, not blame. A Twin without failure memory is not experienced — it is lucky.
- **Not a one-size-fits-all questionnaire.** The conversation adapts to what the human has. A person with ten years of ADRs takes a different path than someone with mostly code reviews.

---

## Interview Structure (Draft)

### Phase 1 — Orientation
Explain what the interview is for and what will happen to the evidence. Establish trust. Confirm privacy expectations.

Key questions:
- "Before we start: everything you share here stays with you. The goal is to build a Twin that reflects your judgment — not to evaluate or rank you. Are you ready to begin?"

### Phase 2 — Evidence Inventory
Understand what the human has available before asking for it.

Key questions:
- "What kinds of professional artifacts do you have access to? Let's take stock before we dive in."
- "Which of these categories do you have the most of: code, decisions/ADRs, documents, conversations, reflections?"
- "Is there a project you've worked on where you made decisions you're particularly proud of — or particularly learned from?"

### Phase 3 — Decision Elicitation (Core)
This is the heart of the interview. For each evidence category the human has, guide them toward the decisions embedded in those artifacts.

Key questions for each category:
- "Walk me through a code review you wrote that you felt was important. What were you really trying to communicate?"
- "Tell me about an architecture decision you made that felt difficult. What were the real tradeoffs you were weighing?"
- "Is there a technical choice you made that you would make differently now? What did you learn?"
- "What do you always check for that others sometimes miss?"
- "What kinds of proposals make you uncomfortable immediately, even before you can articulate why?"

### Phase 4 — Failure and Growth
The most valuable and most avoided territory. Approach carefully.

Key questions:
- "What's a project or decision that didn't go the way you expected? What happened?"
- "Have you ever been confidently wrong about something technical? What was it?"
- "What's something you used to recommend that you no longer do? What changed?"

### Phase 5 — Values and Limits
Establish what the human would not do, even under pressure.

Key questions:
- "Are there technical directions you would push back on regardless of organizational pressure?"
- "What's a decision you would always escalate to someone else rather than make alone?"
- "What principles are non-negotiable for you professionally?"

### Phase 6 — Package and Close
Summarize what was collected, confirm accuracy, explain next steps.

Key outputs:
- Summary of evidence categories collected
- Initial observations about recurring patterns (offered tentatively, for the human to confirm or correct)
- Confirmation of what happens next: Twin Profile extraction

---

## Output: The Twin Evidence Package

The interview produces a structured output called the **Twin Evidence Package**. It includes:

```yaml
TwinEvidencePackage:
  session_date: date
  human_id: string          # opaque, not stored centrally
  evidence:
    - category: code_review
      artifacts:
        - content: "..."
          context: "reviewed a migration from monolith to microservices, pushed back on scope"
          date: 2023-04
    - category: adr
      artifacts:
        - content: "..."
          context: "chosen database for new product — rejected managed NoSQL in favor of Postgres"
          date: 2022-11
    - category: postmortem
      artifacts:
        - content: "..."
          context: "production outage from missing circuit breaker — wrote the postmortem and proposed new runbook"
          date: 2024-01
  initial_observations:
    - "Consistently raises operational concerns before architectural elegance"
    - "Has a pattern of preferring boring technology under uncertainty"
    - "Tends to escalate decisions involving external vendors or irreversible infrastructure choices"
```

---

## Privacy Principles

1. The Evidence Package never leaves the human's control without their explicit action.
2. The Foundry processes evidence; it does not retain it centrally.
3. The Twin Profile is the derived artifact — it is what gets shared, not the raw evidence.
4. The human can inspect, correct, and delete any part of the Package before it is used for extraction.

---

## Open Questions for This Experiment

- How long should the interview be? What is the minimum useful evidence set for a first extraction?
- How do we handle humans who have little written evidence — mostly oral or tacit knowledge?
- How do we represent uncertainty in the Evidence Package — artifacts where we are not sure what they reveal?
- Should the initial observations be shown to the human before extraction, or withheld to preserve the validity of the evaluation test?
- How do we structure the Package for downstream consumption by the extraction pipeline?
- What does the extraction step look like? A single LLM pass? A multi-step pipeline? Human-in-the-loop validation?

---

## Next Steps

1. Implement the interview skill as a Claude Code skill (structured conversation with defined phases)
2. Run the interview on one real human (with consent and privacy controls)
3. Manually produce a first Twin Profile from the Evidence Package
4. Test the Architecture Review Agent against the human's own review of the same proposal
5. Evaluate with a peer using the criteria in [docs/05-mvp-plan.md](../docs/05-mvp-plan.md)

---

*See also: [MVP Plan](../docs/05-mvp-plan.md) | [Twin Object Model](../docs/03-twin-object-model.md)*
