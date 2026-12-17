# Shift History & Priority Notes

*A 0-to-1 feature delivery case study from my work at GuardVision.*

**Role:** Supervisor · **Period:** October 2022 – February 2026

GuardVision's video-surveillance platform supported customers in different operating environments, including manufacturing, showrooms, supermarkets, hospitals, hotels, and other industries.

## The problem

The operation ran 24/7 across three eight-hour shifts. Shift logs and handover records already existed, and Team Leaders and Supervisors could review them. Monitoring Operators, however, did not have a clear priority-wise view of previous-shift activity. During busy periods, teams could be handling more than 100 incidents, making it difficult to pass every site instruction, alert detail, unresolved item, and cross-team blocker through verbal handover alone.

> The records existed. The gap was making the right history and priorities visible to the people who needed them.

## My contribution

I identified the operational gap using customer conversations, site responses, incident patterns, audit reports, team performance, and input from team members. I defined the requirements and feature scope, designed the information structure and initial layout, created and demonstrated the first prototype, set the UAT focus, and followed the feature through launch and post-launch monitoring. Developers implemented the production feature.

## What the feature brought together

- Previous-shift activity organised by hour, with daily, weekly, and monthly history.
- Customer, site, and device context alongside each event.
- Handled, unresolved, and attention-required statuses.
- Shared notes, pending work, and cross-team dependencies.
- Priority notes pinned for a selected duration, then automatically unpinned or expired.

## Shift history

![Shift history view](assets/shift-history-view.svg)

## Priority notes and dependencies

![Priority notes and dependencies](assets/priority-notes-view.svg)

The screens and site entries are examples recreated to explain the feature workflow.

## Interactive prototype

Download [`prototype/index.html`](prototype/index.html) and open it in a browser. Switch between shift history and priority notes, change the history range, filter customer environments, and add a temporary note to see its expiry behaviour.

## UAT and release

I focused UAT on whether operators could find previous-shift context, understand an event's customer/site/device context, distinguish handled from unresolved or attention-required work, identify cross-team blockers, and recognise when a time-limited note was no longer current. I was involved in UAT observations, production launch, and post-launch monitoring.

I do not have a verified before-and-after metric for this feature, so I have not assigned it a numerical impact claim.

---

**Shaibal Barman** · [LinkedIn](https://www.linkedin.com/in/shaibal-barman) · [GitHub](https://github.com/shaibal-barman)
