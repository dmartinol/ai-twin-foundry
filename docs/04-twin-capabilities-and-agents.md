# Twin Capabilities and Agents

An AI Twin is not a single agent.

The Twin is the source: identity, experience, judgment, preferences, and values. Specialized agents are derived expressions of that source — they apply specific capabilities in specific contexts.

---

## The Model

```
Human Experience
    ↓
AI Twin
    ↓
Capabilities
    ↓
Specialized Agents
```

**Capabilities are primary. Agents are derived.**

Humans do not have fixed agents. Humans have capabilities they apply in different contexts. The same architectural judgment that shows up in a design review also shows up in a postmortem analysis. The agent is just the deployment context.

---

## Example Capabilities

| Capability | What it represents |
|---|---|
| Architecture Judgment | Evaluating system designs for soundness, risk, and long-term fit |
| Code Quality Judgment | Assessing code for maintainability, clarity, and standards |
| Risk Assessment | Identifying what could go wrong and when to escalate |
| Technical Communication | Explaining complex ideas at the right abstraction level |
| Planning | Breaking down ambiguous goals into executable steps |
| Mentorship | Teaching patterns, giving growth-oriented feedback |
| Incident Management | Debugging under pressure, containing damage, learning from failure |
| Platform Strategy | Long-term infrastructure and technology selection thinking |
| Organizational Navigation | Understanding people, politics, and how decisions actually get made |
| Delivery Judgment | Sensing when a project is at risk before it shows in metrics |

---

## Agent Taxonomy

### Judgment Agents

Replicate decision-making. They answer: *What would I decide?*

- Architecture Review Agent
- Code Review Agent
- Risk Assessment Agent
- Design Critique Agent
- Tradeoff Analysis Agent
- Technology Selection Agent

### Execution Agents

Perform work. They answer: *What would I do?*

- Builder Agent
- Refactoring Agent
- Automation Agent
- Test Creation Agent
- Documentation Update Agent

### Communication Agents

Explain, translate, document. They answer: *How would I explain this?*

- Technical Writing Agent
- Stakeholder Communication Agent
- Meeting Summary Agent
- RFC Agent
- ADR Agent

### Learning Agents

Improve the Twin. They answer: *How would I improve?*

- Reflection Agent
- Growth Agent
- Mentor Agent
- Mistake Analysis Agent
- Override Analysis Agent

### Governance Agents

Protect alignment. They ensure the Twin acts within its human's defined limits.

- Identity Steward
- Escalation Agent
- Boundary Agent
- Audit Agent

---

## MVP Agents

The first three agents to build are chosen to test three different things:

| Agent | Tests |
|---|---|
| Architecture Review Agent | Judgment — does the Twin evaluate like the human? |
| Code Review Agent | Consistency — does the Twin reproduce the human's standards? |
| Reflection Agent | Evolution — can the Twin learn from corrections? |

Together, these three make the Twin executable and evolvable. Judgment without learning is brittle. Learning without judgment is noise.

---

## How Agents Stay Aligned

An agent is not an independent system. It inherits its values, escalation rules, and confidence thresholds from the Twin Profile. If the Twin's principles change, the agent's behavior changes.

An agent that drifts from the Twin Profile is a bug, not a feature.

---

*See also: [Twin Object Model](03-twin-object-model.md) | [MVP Plan](05-mvp-plan.md)*
