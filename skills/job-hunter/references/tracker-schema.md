# Tracker Schema

`data/job_tracker.csv` is the canonical memory table.

Required columns:

```text
job_id,date_found,last_checked,source,source_url,company,role,job_url,location,work_model,seniority,employment_type,compensation_min,compensation_max,currency,fit_score,role_score,company_score,comp_score,location_score,risk_score,status,next_action,resume_version,cover_letter_status,submission_deadline,contact_name,contact_url,application_url,job_description,notes,tags
```

Rules:

- `job_id`: stable slug derived from company, role, location, and posting URL when no ATS ID exists.
- `date_found` and `last_checked`: ISO date format.
- `work_model`: one of `remote`, `hybrid`, `onsite`, `unknown`.
- `status`: use only statuses from `SKILL.md`.
- `job_description`: short plain-text summary, not a full copied posting.
- `notes`: include fit reasoning, risks, and open questions.
- `tags`: semicolon-separated labels such as `ai;startup;backend`.

Deduplicate by exact `job_url` first, then normalized company + role + location.

## Company Target Tracker

`data/company_targets.csv` tracks high-fit companies for cold outreach when no specific role is available.

Required columns:

```text
company_id,date_found,last_checked,source,source_url,company,website,career_url,priority_track,location,company_stage,fit_score,status,next_action,opening_found,relevant_role_url,contact_name,contact_title,contact_url,contact_email,cold_email_status,outreach_status,why_relevant,notes,tags
```

Rules:

- `company_id`: stable slug derived from company name and website.
- `status`: one of `found`, `research`, `contact_needed`, `drafted`, `approval_requested`, `approved_to_contact`, `contacted`, `replied`, `rejected_by_agent`, `rejected_by_user`, `closed`.
- `opening_found`: `yes`, `no`, or `unknown`.
- `cold_email_status`: `not_started`, `drafted`, `approval_requested`, `approved`, or `sent`.
- `outreach_status`: `not_contacted`, `approval_requested`, `contacted`, `replied`, `follow_up_due`, `closed`.
- Do not include private email addresses from non-public sources.
