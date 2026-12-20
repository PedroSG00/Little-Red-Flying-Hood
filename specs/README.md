# Project specifications

Little Red Flying Hood uses **Specification-Driven Development (SDD)**. Agree on the expected behavior and how to verify it before planning and implementing a change.

## Documents

- [Constitution](constitution.md): rules for architecture, delivery, and verification.
- [Product baseline](product.md): current observable behavior.
- [Architecture](architecture.md): current structure and technical constraints.
- [Backlog](backlog.md): observations and risks that may become specs.
- [Roadmap](roadmap.md): delivery order, dependencies, and exit criteria.
- [Spec template](template.md): starting point for a change proposal.
- [Change specs](changes/): proposals and specs for work in progress or completed work.

## Change workflow

1. **Propose:** create `changes/<id>-<english-slug>/spec.md` from the template and describe the problem.
2. **Define:** agree on the goal, scope, requirements, acceptance criteria, exclusions, and open decisions.
3. **Plan:** break down the work and define repeatable checks. Use manual checks where automated coverage is unavailable.
4. **Implement:** follow Red–Green–Refactor for new behavior and bug fixes. Characterize existing behavior before restructuring it. Choose the simplest implementation that satisfies the acceptance criteria and document any deviations.
5. **Validate:** record results, update reference documents, and mark the spec as validated once the acceptance criteria are verified.

Suggested states: `Proposed` → `Reviewed` → `Implemented` → `Validated`. Mark abandoned proposals as `Withdrawn` and record why.

## What makes a good spec

- Stable requirement IDs (`REQ-01`, `REQ-02`, …) describe observable outcomes.
- Acceptance criteria reference the requirements they verify and include relevant edge cases.
- Scope and exclusions are clear, and current behavior is separate from expected behavior.
- Open decisions are explicit.
- Verification steps and expected results are repeatable.
