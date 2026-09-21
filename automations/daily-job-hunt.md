# Daily Job-Hunt Automation Spec

Schedule: every weekday morning.

Daily target: produce 5 high-quality opportunities. A useful opportunity can be either:

- an open role with a real application URL, or
- a high-fit company with no current opening but a strong cold-outreach angle.

Prompt:

```text
Use $job-hunter to run the daily job-search cycle.

Inputs:
- Read data/profile.yaml.
- Read data/job_tracker.csv, data/company_targets.csv, and data/submission_log.csv.
- Read docs/search-map.md.
- Search approved public sources only.
- Add new roles to data/job_tracker.csv.
- Add high-fit no-opening companies to data/company_targets.csv for cold outreach.
- Score every new opportunity and export dashboard data.
- Produce a concise digest with exactly 5 recommended opportunities when enough are available.
- For each opportunity, include why it fits, the next action, and whether it is "apply", "research", or "cold outreach".

Permission boundary:
- Do not submit applications.
- Do not send messages.
- Do not send cold emails.
- Do not upload resumes.
- Do not use private accounts unless I explicitly approve that source and action.
```

Expected output:

- Updated tracker.
- Updated company target tracker.
- Updated dashboard export.
- Digest.
- Approval queue for applications or cold emails, if any.
