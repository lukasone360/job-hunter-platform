# Job Hunter Platform

A Codex-powered, Instinct-connected, approval-based job-hunting platform. It is designed to find roles, score fit, track the pipeline, draft application materials, send a daily digest to a personal Instinct inbox, and stop for human approval before submitting anything under your name.

## What This Contains

- `skills/job-hunter/`: a reusable Codex skill for the job-hunter agent workflow.
- `config/user.example.yaml`: personal variables template, including Instinct inbox delivery.
- `data/profile.yaml`: your job-search preferences and constraints.
- `data/job_tracker.csv`: the main job memory table.
- `data/company_targets.csv`: high-fit companies for cold outreach, including companies with no current opening.
- `data/submission_log.csv`: append-only record of applications and outreach.
- `dashboard/`: a local HTML dashboard for viewing the tracker.
- `docs/`: source, permission, and operating policies.
- `scripts/`: utilities for initializing and validating tracker data.
- `automations/daily-job-hunt.md`: a trigger specification for scheduled runs.

## Start Here

1. Copy `config/user.example.yaml` to `config/user.local.yaml` and set your Instinct inbox.
2. Edit `data/profile.yaml` with your real preferences.
3. Add resume versions under `resumes/` or link them in `profile.yaml`.
4. Run:

```bash
python3 scripts/job_tracker.py validate-all
python3 scripts/job_tracker.py export-dashboard
python3 -m http.server 8787
```

5. Open `http://localhost:8787/dashboard/`.

## Philosophy

This is a supervised agent system. It can search, evaluate, track, draft, and send a digest to your personal assistant. It should not submit, message companies, upload files, or represent you externally without explicit approval.

## GitHub / Interview Angle

This project demonstrates practical agent design:

- persistent instructions via a Codex skill,
- user-owned configuration for profile and Instinct delivery,
- tool and permission boundaries,
- structured memory,
- repeatable workflows,
- human-in-the-loop automation,
- a dashboard for operational visibility.
