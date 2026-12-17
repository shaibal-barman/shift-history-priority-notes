# Shift History & Priority Notes

*A feature delivery case study from my work at GuardVision.*

**Role:** Supervisor · **Period:** October 2022 – February 2026

GuardVision's core business supported U.S. property-preservation operations. The service ran 24/7 across three eight-hour shifts. During busy periods, teams could be handling more than 100 incidents, so verbal handover alone could not reliably carry every site instruction, alert detail, unresolved item, and cross-team blocker.

## The problem

Shift logs and handover records existed, and Team Leaders and Supervisors could review them. Monitoring Operators, however, did not have a clear priority-wise view of previous-shift activity and recent history. Important context could be missed or repeated when the next shift started work.

> The records existed. The gap was making the right history and priorities visible to the people doing the work.

## My contribution

I identified the gap through customer conversations, site responses, incident patterns, audit reports, team performance, and input from team members. I defined the problem, requirements, feature scope, and information structure; created and demonstrated the initial prototype; set the UAT focus; and followed the feature through launch and post-launch monitoring. Developers implemented the production feature.

## What the feature brought together

- Previous-shift activity organised by hour, with recent history available for context.
- Customer, site, and device details alongside each event.
- Three clear states: handled, unresolved, and attention required.
- Shared notes, pending work, and cross-team dependencies.
- Priority notes pinned for a selected duration, then automatically unpinned or expired.

## Shift history

![Shift history view](assets/shift-history-view.svg)

## Priority notes and dependencies

![Priority notes and dependencies](assets/priority-notes-view.svg)

The screens use generic sample client and site entries.

## Interactive prototype

Download the [prototype HTML](prototype/index.html) and open it in a browser. Switch between shift history and priority notes, review the sample handover entries, and add a temporary note to see its expiry behaviour.

## UAT and release

I focused UAT on whether operators could find previous-shift context, understand an event's customer/site/device details, distinguish handled from unresolved or attention-required work, identify cross-team blockers, and recognise when a time-limited note was no longer current. I was involved in UAT observations, production launch, and post-launch monitoring.

I do not have a verified before-and-after metric for this feature, so I have not assigned it a numerical impact claim.

---

**Shaibal Barman** · [LinkedIn](https://www.linkedin.com/in/shaibal-barman) · [GitHub](https://github.com/shaibal-barman)
