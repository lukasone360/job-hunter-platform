# Workflow

## Daily Search Cycle

1. Load `data/profile.yaml`.
2. Load `data/job_tracker.csv` and `data/submission_log.csv`.
3. Search each approved source category from `docs/source-policy.md`.
4. Normalize open roles to `data/job_tracker.csv`.
5. Normalize strong no-opening companies to `data/company_targets.csv`.
6. Deduplicate against existing rows.
7. Score each new or changed opportunity.
8. Update statuses and next actions.
9. Select the top 5 daily recommendations across roles and company targets.
10. Generate a digest with:
   - new strong matches,
   - cold-outreach company targets,
   - roles needing user review,
   - applications or outreach drafts awaiting approval,
   - stale applications to follow up,
   - rejections and why they were rejected.

## Application Preparation

For roles above the shortlist threshold:

1. Extract core requirements and keywords.
2. Compare against the user's resume/profile evidence.
3. Draft tailored bullet suggestions without inventing facts.
4. Draft a cover letter or recruiter note only if it improves the application.
5. Move the row to `drafted` or `approval_requested`.

## Approval Execution

After the user approves a specific action:

1. Re-read the exact target row.
2. Perform only the approved action.
3. Append the outcome to `data/submission_log.csv`.
4. Update tracker status, `last_checked`, and `next_action`.
