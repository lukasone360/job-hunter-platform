# Daily Job-Hunt Automation Spec

Schedule: every weekday morning.

Daily target: produce 5 high-quality opportunities. A useful opportunity can be either:

- an open role with a real application URL, or
- a high-fit company with no current opening but a strong cold-outreach angle.

Prompt:

```text
Use $job-hunter to run the daily job-search cycle.

Inputs:
- Read config/user.local.yaml if present; otherwise read config/user.example.yaml and ask the user to configure personal variables.
- Read data/profile.yaml.
- Read data/job_tracker.csv, data/company_targets.csv, and data/submission_log.csv.
- Read docs/search-map.md.
- Search approved public sources only.
- Add new roles to data/job_tracker.csv.
- Add high-fit no-opening companies to data/company_targets.csv for cold outreach.
- Score every new opportunity and export dashboard data.
- Produce a concise digest with exactly 5 recommended opportunities when enough are available.
- For each opportunity, include why it fits, the next action, and whether it is "apply", "research", or "cold outreach".
- If delivery.daily_digest.enabled is true and delivery.channel is "instinct_email", prepare the digest for delivery to delivery.instinct.inbox_email.

Permission boundary:
- Do not submit applications.
- Do not send messages.
- Do not send cold emails.
- Do not upload resumes.
- Do not use private accounts unless I explicitly approve that source and action.
- Do not email the digest unless an email-sending connector is available and the configured privacy settings allow digest delivery to Instinct.
```

Expected output:

- Updated tracker.
- Updated company target tracker.
- Updated dashboard export.
- Digest.
- Instinct-ready email digest, if configured.
- Approval queue for applications or cold emails, if any.
